import { expect, test } from "bun:test";
import { readFile } from "node:fs/promises";
import { generateTokens } from "../scripts/build-tokens.ts";
import { parseSource } from "../scripts/read-token-source.ts";
import { readTokenSources, resolveTokens } from "../scripts/resolve-tokens.ts";
import { createTheme, darkTheme, lightTheme } from "../src/tokens/index.ts";
import darkBaseline from "./fixtures/paste/dark.json";
import lightBaseline from "./fixtures/paste/light.json";
import provenance from "./fixtures/paste/provenance.json";
import approvedValues from "./fixtures/approved-values.json";

interface UpstreamProperty {
  category: string;
  comment?: string;
  data_visualization_contrast_pairing?: Array<string>;
  name: string;
  text_contrast_pairing?: Array<string>;
  uicontrol_contrast_pairing?: Array<string>;
}

test("the port retains every agreed name, category, description and contrast pairing", async () => {
  const source = await readTokenSources();

  for (const [theme, baseline] of [
    ["light", lightBaseline],
    ["dark", darkBaseline],
  ] as const) {
    const rows = await resolveTokens(source, theme);

    const retained: Array<UpstreamProperty> = baseline.props.filter(
      (token) => token.category !== "color" && !provenance.removed.includes(token.name),
    );

    expect(rows).toHaveLength(461);
    expect(rows.map((row) => row.metadata.sourceName).sort()).toEqual(
      retained.map((token) => token.name).sort(),
    );

    for (const token of retained) {
      const row = rows.find((entry) => entry.metadata.sourceName === token.name);

      expect(row?.name).toBe(
        token.name.replaceAll(/-([a-z0-9])/g, (_, part: string) => part.toUpperCase()),
      );
      expect(row?.metadata.category).toBe(token.category);
      expect(row?.metadata.description).toBe("comment" in token ? token.comment : undefined);

      for (const field of [
        "text_contrast_pairing",
        "uicontrol_contrast_pairing",
        "data_visualization_contrast_pairing",
      ] as const) {
        const original = field in token ? token[field] : undefined;

        expect(row?.metadata[field]).toEqual(
          original?.filter((name) => !provenance.removed.includes(name)),
        );
      }
    }

    expect(
      Object.keys(
        Object.assign({}, ...Object.values(theme === "light" ? lightTheme : darkTheme)),
      ).sort(),
    ).toEqual(rows.map((row) => row.name).sort());
  }
});

test("all palette entries remain private, including unused entries", async () => {
  const { dark, light } = await readTokenSources();

  for (const [source, baseline] of [
    [light.private, lightBaseline],
    [{ ...light.private, ...dark.private }, darkBaseline],
  ] as const) {
    const aliases = Object.keys(baseline.aliases).filter((name) => name.startsWith("palette-"));

    for (const name of aliases) {
      expect(source[`${name}-color`]?.$type).toBe("color");
    }

    for (const omitted of provenance.omittedAliases) {
      expect(
        Object.keys(source).some(
          (name) =>
            name === omitted ||
            name.startsWith(`${omitted}-color`) ||
            name.startsWith(`${omitted}-shadow`),
        ),
      ).toBe(false);
    }
  }
});

test("value modules expose only semantic values and category groups", async () => {
  const sources = await readTokenSources();

  for (const theme of ["light", "dark"] as const) {
    const values =
      theme === "light"
        ? await import("../src/tokens/light.ts")
        : await import("../src/tokens/dark.ts");

    const rows = await resolveTokens(sources, theme);
    const expected = [...rows.map((row) => row.name), ...Object.keys(lightTheme), "theme"].sort();

    expect(Object.keys(values).sort()).toEqual(expected);
    expect(Object.keys(approvedValues[theme])).toHaveLength(16);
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

test("generation is deterministic and checked-in outputs are current", async () => {
  const first = await generateTokens();
  const second = await generateTokens();

  expect(second).toEqual(first);

  for (const [name, content] of Object.entries(first)) {
    expect(await readFile(new URL(`../src/tokens/${name}`, import.meta.url), "utf8")).toBe(content);
  }
});
