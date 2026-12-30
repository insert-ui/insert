import { expect, test } from "bun:test";
import generated from "../src/tokens/metadata.json";
import companion from "../tokens/css.json";
import dark from "../tokens/dark.json";
import light from "../tokens/light.json";
import { readTokenSources, resolveTokens } from "./resolve-tokens.ts";
import { categories } from "./token-categories.ts";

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

test("generated metadata keeps source descriptions and provenance in both themes", () => {
  for (const theme of ["light", "dark"] as const) {
    const { colorBackgroundUser } = (theme === "light" ? light : dark).tokens;

    const entries = {
      colorBackgroundUser: {
        description: colorBackgroundUser.$description,
        metadata: colorBackgroundUser.$extensions["app.insert"],
      },
      colorScheme: companion[theme].css.colorScheme,
      fontSizeBase: companion.light.css.fontSizeBase,
      spaceNegative40: companion.light.negative.spaceNegative40,
    };

    for (const [name, { description, metadata }] of Object.entries(entries)) {
      const row = generated[theme].find((entry) => entry.name === name);

      expect(row).toMatchObject({
        category: metadata.category,
        source: metadata.source,
        sourceName: metadata.sourceName,
        type: metadata.type,
        visibility: metadata.visibility,
      });
      expect(row?.description).toBe(description ?? undefined);
    }
  }
});
