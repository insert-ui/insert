import { expect, test } from "bun:test";
import { collect, compile, properties } from "../src/styling/build.ts";
import { mergeStyles } from "../src/styling/merge.ts";
import { createTheme, lightTheme } from "../src/tokens/index.ts";

test("component layers preserve other breakpoints and states", () => {
  const styles = mergeStyles(
    {
      _hover: { color: "colorText", opacity: 0.4 },
      padding: ["space20", "space30"],
      paddingLeft: "space40",
      paddingX: "space50",
    },
    { _hover: { opacity: 1 }, paddingX: [null, "space60"] },
  );

  expect(styles.paddingLeft).toEqual(["space40", "space60"]);
  expect(styles.paddingRight).toEqual(["space50", "space60"]);
  expect(styles.paddingTop).toEqual(["space20", "space30"]);
  expect(styles._hover).toEqual({ color: "colorText", opacity: 1 });
});

test("library and consumer keys produce deterministic responsive Panda CSS", async () => {
  const keys = collect(
    'const props={padding:token, "--measure":"3px"}; <Box {...props} _hover={{_focus:{opacity:active?1:0}}} />',
    "component.tsx",
  );

  const themes = { custom: createTheme(lightTheme, { textColors: { colorText: "#123456" } }) };
  const result = await compile(keys, themes);
  expect(await compile(new Set([...keys].reverse()), themes)).toEqual(result);
  expect(result.classes["_hover/_focusmd:opacity"]).toBeDefined();
  expect(result.css).toContain("padding-left: var(");
  expect(result.css).toContain("--measure: var(");
  expect(result.css).toContain("--insert-colorText: #123456");
  expect(result.css).toContain("min-width: 64rem");
});

test("the CSS inventory includes vendor and recently added properties", async () => {
  expect(properties.size).toBeGreaterThan(900);
  const { classes } = await compile(properties);

  for (const key of [
    "animationTrigger",
    "WebkitLineClamp",
    "aspectRatio",
    "containerType",
    "backdropFilter",
    "gridTemplateColumns",
  ]) {
    expect(classes[":" + key]).toBeDefined();
  }
});

test("Paste vendor spellings map to supported CSS properties", () => {
  expect(
    mergeStyles({ "-webkit-opacity": 0.5, "-webkit-text-fill-color": "currentColor" }),
  ).toEqual({ opacity: 0.5, WebkitTextFillColor: "currentColor" });
});
