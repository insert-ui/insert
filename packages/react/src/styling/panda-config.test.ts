import { createCompilerFromSnapshot, createConfigSnapshot } from "@pandacss/dev/node";
import { expect, test } from "bun:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Box } from "../index.ts";
import { lightTheme } from "../tokens/index.ts";
import { insertConfig } from "./panda-config.ts";
import { categories, shorthands } from "./contract.ts";

test("Insert registers category-specific utilities", () => {
  const config = insertConfig([]);

  for (const [key, group] of Object.entries(categories)) {
    expect(config.utilities[key]?.values).toBe(group);
  }
});

function compileUtilities(source: string) {
  const compiler = createCompilerFromSnapshot(
    createConfigSnapshot({ ...insertConfig([]), cwd: ".", outdir: "styled-system" }),
  );

  compiler.parseFileSource("app.tsx", `import { Box } from "@insert-ui/react";\n${source}`);

  return compiler.getLayerCss({ layers: ["utilities"] }).css;
}

const overlaps = [
  ["marginX", "marginInlineStart", "space100", "space20"],
  ["marginX", "marginInlineEnd", "space100", "space20"],
  ["marginY", "marginBlockStart", "space100", "space20"],
  ["marginY", "marginBlockEnd", "space100", "space20"],
  ["paddingX", "paddingInlineStart", "space100", "space20"],
  ["paddingX", "paddingInlineEnd", "space100", "space20"],
  ["paddingY", "paddingBlockStart", "space100", "space20"],
  ["paddingY", "paddingBlockEnd", "space100", "space20"],
  ["size", "inlineSize", "size40", "size10"],
  ["size", "blockSize", "size40", "size10"],
  ["size", "width", "size40", "size10"],
  ["size", "height", "size40", "size10"],
] as const;

test.each(overlaps)("%s yields to %s", (broad, narrow, broadToken, narrowToken) => {
  for (const source of [
    `<Box ${broad}="${broadToken}" ${narrow}="${narrowToken}" />`,
    `<Box ${narrow}="${narrowToken}" ${broad}="${broadToken}" />`,
    `<Box ${broad}={[null, "${broadToken}"]} ${narrow}={[null, "${narrowToken}"]} />`,
    `<Box _hover={{ ${broad}: "${broadToken}", ${narrow}: "${narrowToken}" }} />`,
  ]) {
    const css = compileUtilities(source);

    // Both rules have equal specificity, so the later one wins.
    expect(css).toContain(`-${broadToken})`);
    expect(css.indexOf(`-${narrowToken})`)).toBeGreaterThan(css.lastIndexOf(`-${broadToken})`));
  }
});

test.each(Object.entries(shorthands))("%s generates the same CSS as %s", (shorthand, property) => {
  const group = new Map<string, keyof typeof lightTheme>(Object.entries(categories)).get(property);
  const value = group ? Object.keys(lightTheme[group])[0] : "inherit";
  const css = compileUtilities(`<Box ${shorthand}="${value}" />`);

  expect(css).toContain(`_${value}`);
  expect(css).toBe(compileUtilities(`<Box ${property}="${value}" />`));
});

test("size applies when a narrower prop is undefined", () => {
  const css = compileUtilities('<Box size="size40" inlineSize={open ? "size10" : undefined} />');

  const markup = renderToStaticMarkup(
    createElement(Box, { inlineSize: undefined, size: "size40" }),
  );

  expect(css).toContain(".size_size40 {");
  expect(markup).toContain("size_size40");
});

test("Box renders the class names generated for aliased props", () => {
  const css = compileUtilities(
    '<Box marginX="space100" marginY="space100" paddingX="space100" paddingY="space100" size="size40" />',
  );

  const markup = renderToStaticMarkup(
    createElement(Box, {
      marginX: "space100",
      marginY: "space100",
      paddingX: "space100",
      paddingY: "space100",
      size: "size40",
    }),
  );

  const classNames = css.match(/[\w-]+_(?:size40|space100)/g) ?? [];

  expect(classNames).toHaveLength(5);

  for (const className of classNames) {
    expect(markup).toContain(className);
  }
});
