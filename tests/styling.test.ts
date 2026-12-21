import { expect, test } from "bun:test";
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
