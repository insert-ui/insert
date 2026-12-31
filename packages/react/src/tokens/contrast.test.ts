import { expect, test } from "bun:test";
import Color from "colorjs.io";
import lightSource from "../../tokens/light.json";
import { darkTheme, lightTheme } from "./index.ts";
import metadata from "./metadata.json";
import type { Theme } from "./types.ts";

const pairingClasses = [
  "text_contrast_pairing",
  "uicontrol_contrast_pairing",
  "data_visualization_contrast_pairing",
] as const;

type PairingClass = (typeof pairingClasses)[number];

type ThemeName = "light" | "dark";

const floors: Record<PairingClass, Record<ThemeName, number>> = {
  data_visualization_contrast_pairing: { dark: 2, light: 2.25 },
  text_contrast_pairing: { dark: 4.5, light: 4.5 },
  uicontrol_contrast_pairing: { dark: 3, light: 3 },
};

interface PairingRow extends Partial<Record<PairingClass, Array<string>>> {
  name: string;
  sourceName: string;
}

interface Pair {
  background: string;
  foreground: string;
}

type Measurement = { ratio: number } | { unavailable: string };

type ColorValues = Readonly<Record<string, string>>;

function flattenTheme(theme: Theme): ColorValues {
  return Object.fromEntries(Object.values(theme).flatMap((group) => Object.entries(group)));
}

const themeValues = { dark: flattenTheme(darkTheme), light: flattenTheme(lightTheme) };

function selectPairs(rows: Array<PairingRow>, pairingClass: PairingClass): Array<Pair> {
  const publicNames = new Map(rows.map(({ name, sourceName }) => [sourceName, name]));

  return rows.flatMap((row) =>
    (row[pairingClass] ?? []).map((sourceName) => ({
      background: publicNames.get(sourceName) ?? sourceName,
      foreground: row.name,
    })),
  );
}

function formatPair({ background, foreground }: Pair): string {
  return `${foreground} on ${background}`;
}

function listMissingPairs(expected: Array<Pair>, actual: Array<Pair>): Array<string> {
  const actualNames = new Set(actual.map(formatPair));

  return [...new Set(expected.map(formatPair)).difference(actualNames)];
}

function compositeColor(foreground: Color, background: Color): Color {
  if (foreground.alpha === 1) {
    return foreground;
  }

  const opaqueForeground = foreground.clone();
  opaqueForeground.alpha = 1;

  return background.mix(opaqueForeground, foreground.alpha, { space: "srgb" });
}

function measureContrast(
  { background, foreground }: Pair,
  values: ColorValues,
  surface?: string,
): Measurement {
  const foregroundColor = Color.try(values[foreground] ?? "");
  const backgroundColor = Color.try(values[background] ?? "");

  if (!foregroundColor || !backgroundColor) {
    return { unavailable: `no valid color for ${foregroundColor ? background : foreground}` };
  }

  let resolvedBackground = backgroundColor;

  if (backgroundColor.alpha < 1) {
    const surfaceColor = Color.try(surface ?? "");

    if (surfaceColor?.alpha !== 1) {
      return { unavailable: `translucent ${background} needs an opaque surface` };
    }

    resolvedBackground = compositeColor(backgroundColor, surfaceColor);
  }

  const resolvedForeground = compositeColor(foregroundColor, resolvedBackground);

  return { ratio: resolvedBackground.contrastWCAG21(resolvedForeground) };
}

function contrastFailure(
  pair: Pair,
  measurement: Measurement,
  theme: ThemeName,
  pairingClass: PairingClass,
): string | undefined {
  const floor = floors[pairingClass][theme];

  if ("ratio" in measurement && measurement.ratio >= floor) {
    return undefined;
  }

  const result =
    "ratio" in measurement
      ? `ratio ${measurement.ratio}:1`
      : `unavailable: ${measurement.unavailable}`;

  return `${theme}: ${formatPair(pair)}, needs ${floor}:1, ${result}`;
}

const sourceTokens = Object.entries(lightSource.tokens);

const sourceToPublicName = new Map(
  sourceTokens.map(([name, token]) => [token.$extensions["app.insert"].sourceName, name]),
);

for (const pairingClass of pairingClasses) {
  const pairs = selectPairs(metadata.light, pairingClass);

  test(`${pairingClass} matches the pairs that the light source declares`, () => {
    const declared: Array<Pair> = [];

    for (const [foreground, token] of sourceTokens) {
      for (const sourceName of token.$extensions["app.insert"][pairingClass] ?? []) {
        declared.push({ background: sourceToPublicName.get(sourceName) ?? sourceName, foreground });
      }
    }

    expect(pairs).not.toBeEmpty();
    expect({
      extra: listMissingPairs(pairs, declared),
      missing: listMissingPairs(declared, pairs),
    }).toEqual({ extra: [], missing: [] });
  });

  test(`${pairingClass} covers every pair that dark declares`, () => {
    expect(listMissingPairs(selectPairs(metadata.dark, pairingClass), pairs)).toEqual([]);
  });

  for (const themeName of ["light", "dark"] as const) {
    test(`${pairs.length} ${pairingClass} pairs meet the floor in ${themeName}`, () => {
      const failures = pairs
        .map((pair) => {
          const measurement = measureContrast(pair, themeValues[themeName]);

          return contrastFailure(pair, measurement, themeName, pairingClass);
        })
        .filter((failure) => failure !== undefined);

      expect(failures).toEqual([]);
    });
  }
}

const pair = { background: "surface", foreground: "ink" };

for (const [pairingClass, theme, minimum] of [
  ["text_contrast_pairing", "light", 4.5],
  ["text_contrast_pairing", "dark", 4.5],
  ["uicontrol_contrast_pairing", "light", 3],
  ["uicontrol_contrast_pairing", "dark", 3],
  ["data_visualization_contrast_pairing", "light", 2.25],
  ["data_visualization_contrast_pairing", "dark", 2],
] as const) {
  test(`${pairingClass} in ${theme} accepts ${minimum}:1 and rejects a ratio just below it`, () => {
    const below = minimum - 0.001;

    expect(contrastFailure(pair, { ratio: minimum }, theme, pairingClass)).toBeUndefined();
    expect(contrastFailure(pair, { ratio: below }, theme, pairingClass)).toBe(
      `${theme}: ink on surface, needs ${minimum}:1, ratio ${below}:1`,
    );
  });
}

test("selection maps source names to public names and names a replaced pair", () => {
  const rows = [
    { name: "ink", sourceName: "color-ink", text_contrast_pairing: ["color-surface", "gone"] },
    { name: "surface", sourceName: "color-surface" },
  ];

  const selected = selectPairs(rows, "text_contrast_pairing");

  expect(selected).toEqual([pair, { background: "gone", foreground: "ink" }]);
  expect(selectPairs(rows, "uicontrol_contrast_pairing")).toEqual([]);
  expect(listMissingPairs([pair, { background: "panel", foreground: "ink" }], selected)).toEqual([
    "ink on panel",
  ]);
});

test("a missing or invalid color fails and names the token", () => {
  for (const [values, name] of [
    [{ surface: "#ffffff" }, "ink"],
    [{ ink: "#000000" }, "surface"],
    [{ ink: "#000000", surface: "invalid" }, "surface"],
  ] satisfies Array<[ColorValues, string]>) {
    expect(measureContrast(pair, values)).toEqual({ unavailable: `no valid color for ${name}` });
  }
});

test("a translucent background needs an opaque surface", () => {
  const values = { ink: "#000000", surface: "rgb(0% 0% 0% / 0.5)" };
  const reason = "translucent surface needs an opaque surface";

  expect(
    contrastFailure(pair, measureContrast(pair, values), "light", "text_contrast_pairing"),
  ).toBe(`light: ink on surface, needs 4.5:1, unavailable: ${reason}`);
  expect(measureContrast(pair, values, "rgb(100% 100% 100% / 0.5)")).toEqual({
    unavailable: reason,
  });
});

test("translucent colors match the opaque colors that a person sees", () => {
  const translucent = { ink: "rgb(0% 0% 0% / 0.5)", surface: "rgb(0% 0% 0% / 0.5)" };
  const seen = new Color("rgb(50% 50% 50%)").contrastWCAG21("rgb(25% 25% 25%)");

  expect(measureContrast(pair, translucent, "#ffffff")).toEqual({
    ratio: expect.closeTo(seen, 10),
  });
});

test("Dark inverse error borders contrast with the inverse body", () => {
  const shadow = darkTheme.boxShadows.shadowBorderErrorWeak;
  const border = new Color(shadow.slice(shadow.indexOf("rgb(")));
  const surface = darkTheme.backgroundColors.colorBackgroundBodyInverse;

  expect(border.contrastWCAG21(surface)).toBeGreaterThanOrEqual(
    floors.uicontrol_contrast_pairing.dark,
  );
});
