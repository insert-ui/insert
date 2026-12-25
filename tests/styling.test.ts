import { createCompilerFromSnapshot, createConfigSnapshot } from "@pandacss/dev/node";
import { expect, test } from "bun:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Box } from "../src/index.ts";
import { insertConfig } from "../src/panda.ts";
import { createTheme, lightTheme, darkTheme } from "../src/tokens/index.ts";
import { categories } from "../src/styling/contract.ts";

test("Insert registers independent semantic themes and category-specific utilities", () => {
  const brand = createTheme(lightTheme, { textColors: { colorText: "#123456" } });
  const config = insertConfig(["src/**/*.tsx"], { brand });
  expect(config.themes.brand?.semanticTokens.textColors?.colorText).toEqual({ value: "#123456" });
  expect(config.themes.dark?.semanticTokens.textColors?.colorText).toEqual({
    value: darkTheme.textColors.colorText,
  });

  for (const [key, group] of Object.entries(categories)) {
    expect(config.utilities[key]?.values).toBe(group);
  }
});

function compileUtilities(source: string) {
  const compiler = createCompilerFromSnapshot(
    createConfigSnapshot({ ...insertConfig([]), cwd: ".", outdir: "styled-system" }),
  );

  compiler.parseFileSource("app.tsx", `import { Box } from "insert";\n${source}`);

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
    `<Box css={[{ ${broad}: "${broadToken}" }, { ${narrow}: "${narrowToken}" }]} />`,
    `<Box css={[{ ${narrow}: "${narrowToken}" }, { ${broad}: "${broadToken}" }]} />`,
    `<Box ${broad}={[null, "${broadToken}"]} ${narrow}={[null, "${narrowToken}"]} />`,
    `<Box _hover={{ ${broad}: "${broadToken}", ${narrow}: "${narrowToken}" }} />`,
  ]) {
    const css = compileUtilities(source);

    // Both rules have equal specificity, so the later one wins.
    expect(css).toContain(`-${broadToken})`);
    expect(css.indexOf(`-${narrowToken})`)).toBeGreaterThan(css.lastIndexOf(`-${broadToken})`));
  }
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
