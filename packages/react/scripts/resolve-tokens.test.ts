import { expect, test } from "bun:test";
import { readTokenSources, resolveTokens } from "./resolve-tokens.ts";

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

test("dark inherits the circle radius and overrides the base font size", async () => {
  const source = await readTokenSources();
  const { borderRadiusCircle, fontSizeBase } = source.companion.light.css;

  if (!borderRadiusCircle || !fontSizeBase) {
    throw new Error("Missing CSS companion source");
  }

  borderRadiusCircle.value = "33.5%";
  fontSizeBase.value = "62.5%";
  source.companion.dark.css.fontSizeBase = { ...fontSizeBase, value: "110%" };

  for (const theme of ["light", "dark"] as const) {
    const rows = await resolveTokens(source, theme);

    expect(rows.find((row) => row.name === "borderRadiusCircle")?.value).toBe("33.5%");
    expect(rows.find((row) => row.name === "colorScheme")?.value).toBe(theme);
    expect(rows.find((row) => row.name === "fontSizeBase")?.value).toBe(
      theme === "light" ? "62.5%" : "110%",
    );
  }
});

const invalidCSS = [
  ["light", "colorScheme", "color-scheme", "dark"],
  ["dark", "colorScheme", "color-scheme", "light"],
  ["dark", "colorScheme", "radius", "dark"],
  ["light", "borderRadiusCircle", "radius", "50"],
  ["dark", "borderRadiusCircle", "radius", "50.%"],
  ["light", "borderRadiusCircle", "font-size", "50%"],
  ["light", "fontSizeBase", "font-size", "16px"],
  ["dark", "fontSizeBase", "font-size", "-100%"],
  ["light", "fontSizeBase", "font-size", "1x5%"],
  ["dark", "fontSizeBase", "radius", "100%"],
  ["light", "fontSizeOther", "font-size", "100%"],
] as const;

test.each(invalidCSS)(
  "%s rejects CSS companion %s in %s with value %s",
  async (theme, name, category, value) => {
    const source = await readTokenSources();
    const entry = source.companion.light.css[name === "fontSizeOther" ? "fontSizeBase" : name];

    if (!entry) {
      throw new Error("Missing CSS companion source");
    }

    source.companion[theme].css[name] = {
      ...entry,
      metadata: { ...entry.metadata, category },
      value,
    };

    await expect(resolveTokens(source, theme)).rejects.toThrow(
      `Unsupported CSS companion entry: ${name}`,
    );
  },
);

test.each([
  ["spaceNegative40", "Duplicate derived token: spaceNegative40"],
  ["fontSizeBase", "Duplicate or invalid public name: fontSizeBase"],
])("semantic token %s cannot reuse a companion name", async (name, message) => {
  const source = await readTokenSources();
  const token = source.light.tokens.space40;

  if (!token) {
    throw new Error("Missing semantic spacing source");
  }

  source.light.tokens[name] = token;

  await expect(resolveTokens(source, "light")).rejects.toThrow(message);
});

test("negative spacing follows private aliases and keeps its description in both themes", async () => {
  const source = await readTokenSources();
  const entry = source.companion.light.negative.spaceNegative40;

  if (!entry) {
    throw new Error("Missing negative spacing source");
  }

  entry.description = "Offset for the base gap";
  entry.negate = "private.gap";
  source.light.private.gap = { $type: "dimension", $value: "{private.base}" };
  source.light.private.base = { $type: "dimension", $value: { unit: "px", value: 8 } };
  source.dark.private.base = { $type: "dimension", $value: { unit: "px", value: 12 } };

  for (const theme of ["light", "dark"] as const) {
    const rows = await resolveTokens(source, theme);
    const negative = rows.find((row) => row.name === "spaceNegative40");

    expect(negative?.value).toBe(theme === "light" ? "-8px" : "-12px");
    expect(negative?.metadata.description).toBe("Offset for the base gap");
  }
});

test.each([
  ["spaceNegative40", "sizing"],
  ["spaceNegativeSmall", "spacing"],
])("negative spacing rejects %s in %s", async (name, category) => {
  const source = await readTokenSources();
  const entry = source.companion.light.negative.spaceNegative40;

  if (!entry) {
    throw new Error("Missing negative spacing source");
  }

  source.companion.dark.negative[name] = {
    ...entry,
    metadata: { ...entry.metadata, category },
  };

  await expect(resolveTokens(source, "dark")).rejects.toThrow(`Invalid negative spacing: ${name}`);
});

test.each([
  ["{tokens.space40}", "Negative spacing must use a private dimension: tokens.space40"],
  ["{private.missing}", "private.missing: expected a dimension"],
  ["{private.palette-purple-30-color}", "private.palette-purple-30-color: expected a dimension"],
  ["private.base", "private.gap: invalid dimension reference"],
  ["{private.base}", "Cyclic negative-spacing reference: private.gap"],
])("negative spacing rejects alias %s", async (alias, message) => {
  const source = await readTokenSources();
  const entry = source.companion.light.negative.spaceNegative40;

  if (!entry) {
    throw new Error("Missing negative spacing source");
  }

  source.companion.dark.negative.spaceNegative40 = { ...entry, negate: "private.gap" };
  source.dark.private.gap = { $type: "dimension", $value: alias };
  source.dark.private.base = { $type: "dimension", $value: "{private.gap}" };

  await expect(resolveTokens(source, "dark")).rejects.toThrow(message);
});
