import { expect, test } from "bun:test";
import { createTheme, darkTheme, lightTheme } from "./index.ts";

test("semantic overrides are independent and do not mutate either base", () => {
  const originalDark = structuredClone(darkTheme);
  const originalLight = structuredClone(lightTheme);

  const result = createTheme(darkTheme, {
    backgroundColors: { colorBackgroundBrand10: "#123456" },
    spacings: { space40: "2rem" },
  });

  expect(result.backgroundColors.colorBackgroundBrand10).toBe("#123456");
  expect(result.backgroundColors.colorBackgroundBrand20).toBe(
    darkTheme.backgroundColors.colorBackgroundBrand20,
  );
  expect(result.boxShadows.shadowBorderBrand10).toBe(darkTheme.boxShadows.shadowBorderBrand10);
  expect(result.spacings.spaceNegative40).toBe(darkTheme.spacings.spaceNegative40);
  expect(darkTheme).toEqual(originalDark);
  expect(lightTheme).toEqual(originalLight);
  expect(result.colorSchemes).toEqual(darkTheme.colorSchemes);
  expect(Object.isFrozen(result.backgroundColors)).toBe(true);
});

test("JavaScript consumers cannot add categories, names or non-string values", () => {
  for (const overrides of [
    { colors: {} },
    { backgroundColors: { colorText: "red" } },
    { spacings: { space40: 12 } },
    { fonts: null },
    { spacings: { __proto__: null, constructor: "red" } },
  ]) {
    // @ts-expect-error Exercise invalid JavaScript input at the public boundary.
    expect(() => createTheme(lightTheme, overrides)).toThrow();
  }
});
