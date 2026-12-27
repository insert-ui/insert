import { expect, test } from "bun:test";
import { categories } from "../scripts/token-categories.ts";
import { parseSource } from "../scripts/read-token-source.ts";
import { readTokenSources, resolveTokens } from "../scripts/resolve-tokens.ts";
import { createTheme, darkTheme, lightTheme } from "../src/tokens/index.ts";

test("generated modules expose semantic values in their declared categories", async () => {
  const sources = await readTokenSources();

  for (const theme of ["light", "dark"] as const) {
    const values =
      theme === "light"
        ? await import("../src/tokens/light.ts")
        : await import("../src/tokens/dark.ts");

    const rows = await resolveTokens(sources, theme);

    const expected = [
      ...rows.map((row) => row.name),
      ...Object.values(categories).map(([group]) => group),
      "theme",
    ].sort();

    expect(Object.keys(values).sort()).toEqual(expected);

    for (const [category, [group]] of Object.entries(categories)) {
      expect(Object.entries<string>(values.theme[group])).toEqual(
        rows
          .filter((row) => row.metadata.category === category)
          .map((row) => [row.name, row.value]),
      );
    }
  }
});

test("source scale edits update derived negatives in both themes", async () => {
  const source = await readTokenSources();
  const space = source.light.private["space-40-dimension"];

  if (!space) {
    throw new Error("Missing positive spacing source");
  }

  space.$value = { unit: "rem", value: 2 };

  for (const theme of ["light", "dark"] as const) {
    const rows = await resolveTokens(source, theme);

    expect(rows.find((row) => row.name === "space40")?.value).toBe("2rem");
    expect(rows.find((row) => row.name === "spaceNegative40")?.value).toBe("-2rem");
  }
});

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

test("source reader rejects duplicate keys before values can be overwritten", () => {
  expect(() => parseSource('{"tokens":{},"tokens":{}}', "duplicate.json")).toThrow("duplicate key");
});
