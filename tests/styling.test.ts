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
  ["marginX", "marginInlineStart"],
  ["marginX", "marginInlineEnd"],
  ["marginY", "marginBlockStart"],
  ["marginY", "marginBlockEnd"],
  ["paddingX", "paddingInlineStart"],
  ["paddingX", "paddingInlineEnd"],
  ["paddingY", "paddingBlockStart"],
  ["paddingY", "paddingBlockEnd"],
] as const;

test.each(overlaps)("%s yields to %s", (axis, edge) => {
  for (const source of [
    `<Box ${axis}="space100" ${edge}="space20" />`,
    `<Box ${edge}="space20" ${axis}="space100" />`,
    `<Box css={[{ ${axis}: "space100" }, { ${edge}: "space20" }]} />`,
    `<Box css={[{ ${edge}: "space20" }, { ${axis}: "space100" }]} />`,
    `<Box ${axis}={[null, "space100"]} ${edge}={[null, "space20"]} />`,
    `<Box _hover={{ ${axis}: "space100", ${edge}: "space20" }} />`,
  ]) {
    const css = compileUtilities(source);

    // Both rules have equal specificity, so the later one wins.
    expect(css).toContain("var(--spacings-space100)");
    expect(css.indexOf("var(--spacings-space20)")).toBeGreaterThan(
      css.lastIndexOf("var(--spacings-space100)"),
    );
  }
});

test("Box renders the class names generated for the axis props", () => {
  const css = compileUtilities(
    '<Box marginX="space100" marginY="space100" paddingX="space100" paddingY="space100" />',
  );

  const markup = renderToStaticMarkup(
    createElement(Box, {
      marginX: "space100",
      marginY: "space100",
      paddingX: "space100",
      paddingY: "space100",
    }),
  );

  const classNames = css.match(/[\w-]+_space100/g) ?? [];

  expect(classNames).toHaveLength(4);

  for (const className of classNames) {
    expect(markup).toContain(className);
  }
});
