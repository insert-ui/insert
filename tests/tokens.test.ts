import { expect, test } from "bun:test";
import { readFile } from "node:fs/promises";
import { generateTokens } from "../scripts/build-tokens.ts";
import { parseSource } from "../scripts/read-token-source.ts";
import { readTokenSources, resolveTokens } from "../scripts/resolve-tokens.ts";
import { createTheme, darkTheme, lightTheme } from "../src/tokens/index.ts";

const categorySizes = {
  "background-color": 70,
  "border-color": 50,
  "border-width": 5,
  "box-shadow": 86,
  "color-scheme": 1,
  "data-visualization": 10,
  font: 7,
  "font-size": 15,
  "font-weight": 6,
  "line-height": 16,
  radius: 12,
  sizing: 60,
  spacing: 52,
  "text-color": 61,
  "z-index": 10,
};

test("light and dark implement the same Insert semantic contract", async () => {
  const source = await readTokenSources();
  const light = await resolveTokens(source, "light");
  const dark = await resolveTokens(source, "dark");

  expect(light.map((row) => [row.name, row.metadata.category])).toEqual(
    dark.map((row) => [row.name, row.metadata.category]),
  );

  for (const rows of [light, dark]) {
    expect(rows).toHaveLength(461);

    for (const [category, size] of Object.entries(categorySizes)) {
      expect(rows.filter((row) => row.metadata.category === category)).toHaveLength(size);
    }

    for (const row of rows) {
      expect(row.metadata.source).toStartWith("tokens/");
      expect(row.metadata.visibility).toBe("public");
      expect(row.value).not.toBeEmpty();
      expect(row.name).not.toMatch(/Subaccount|Trial|Deprecated/);
    }
  }
});

test("private palette and alias values stay outside the public exports", async () => {
  const sources = await readTokenSources();

  for (const theme of ["light", "dark"] as const) {
    const values =
      theme === "light"
        ? await import("../src/tokens/light.ts")
        : await import("../src/tokens/dark.ts");

    const rows = await resolveTokens(sources, theme);
    const expected = [...rows.map((row) => row.name), ...Object.keys(lightTheme), "theme"].sort();

    expect(Object.keys(values).sort()).toEqual(expected);

    for (const name of Object.keys({ ...sources.light.private, ...sources.dark.private })) {
      expect(Object.hasOwn(values, name)).toBe(false);
    }
  }
});

test("default brand roles and font stacks follow the Insert contract", async () => {
  const source = await readTokenSources();

  expect(source.light.private["insert-brand-accent-color"]?.$value).toBe(
    "{private.palette-blue-50-color}",
  );
  expect(source.light.private["palette-blue-50-color"]?.$value).toEqual({
    alpha: 1,
    colorSpace: "srgb",
    components: [0, 140 / 255, 1],
  });

  for (const theme of [lightTheme, darkTheme]) {
    for (const value of [
      theme.backgroundColors.colorBackgroundBrand10,
      theme.backgroundColors.colorBackgroundBrand20,
      theme.backgroundColors.colorBackgroundBrand30,
    ]) {
      expect(value).toBe(theme.backgroundColors.colorBackgroundBrand10);
    }

    expect(theme.boxShadows.shadowBorderBrand10).toBe(theme.boxShadows.shadowBorderBrand20);
    expect(theme.boxShadows.shadowBorderBrand20).toBe(theme.boxShadows.shadowBorderBrand30);

    for (const value of Object.values(theme.fonts)) {
      expect(value).toContain("Geist");
    }

    expect(theme.fonts.fontFamilyCode).toContain("Geist Mono");
    expect(theme.fonts.fontFamilyCode).toMatch(/"?Courier"?, monospace$/);
  }

  expect(lightTheme.colorSchemes.colorScheme).toBe("light");
  expect(darkTheme.colorSchemes.colorScheme).toBe("dark");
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
  expect(darkTheme.spacings.space40).toBe("0.75rem");
  expect(lightTheme.spacings.space40).toBe("0.75rem");
  expect(result.colorSchemes.colorScheme).toBe("dark");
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

test("invalid source graphs and duplicate keys fail generation", async () => {
  expect(() => parseSource('{"tokens":{},"tokens":{}}', "duplicate.json")).toThrow("duplicate key");

  for (const value of ["{private.missing}", "{tokens.colorBackground}"]) {
    const source = await readTokenSources();
    const token = source.light.tokens.colorBackground;

    if (!token) {
      throw new Error("Missing source fixture");
    }

    token.$value = value;

    await expect(resolveTokens(source, "light")).rejects.toThrow();
  }
});

test("generation is deterministic and local outputs match the source", async () => {
  const first = await generateTokens();
  const second = await generateTokens();

  expect(second).toEqual(first);

  for (const [name, content] of Object.entries(first)) {
    expect(await readFile(new URL(`../src/tokens/${name}`, import.meta.url), "utf8")).toBe(content);
  }
});
