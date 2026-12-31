import type { Theme } from "@insert-ui/react/theme";
import { token } from "@insert-ui/react/tokens";
import metadata from "../../../../packages/react/src/tokens/metadata.json";
import type { ThemeName } from "../example-theme.ts";

export const groupLabels = {
  backgroundColors: "Background colors",
  borderColors: "Border colors",
  borderWidths: "Border widths",
  boxShadows: "Shadows",
  colorSchemes: "Color schemes",
  dataVisualization: "Data visualization",
  fonts: "Font families",
  fontSizes: "Font sizes",
  fontWeights: "Font weights",
  lineHeights: "Line heights",
  radii: "Border radii",
  sizings: "Sizes",
  spacings: "Spacing",
  textColors: "Text colors",
  zIndices: "Z-index",
} satisfies Record<keyof Theme, string>;

export interface TokenEntry {
  alternate?: string;
  description?: string;
  name: string;
  pairings: Array<{ label: string; names: Array<string> }>;
  value: string;
  variable: string;
}

export interface TokenGroup {
  entries: Array<TokenEntry>;
  key: keyof Theme;
}

function alternateValue(value: string) {
  if (value.endsWith("rem")) {
    return `${Number.parseFloat(value) * 16}px`;
  }

  const rgb = value.match(/^rgb\(([\d.]+)% ([\d.]+)% ([\d.]+)%(?: \/ ([\d.]+))?\)$/);

  if (!rgb) {
    return;
  }

  const channels = rgb.slice(1, 4).map((percent) => Number(percent) / 100);

  if (rgb[4]) {
    channels.push(Number(rgb[4]));
  }

  return `#${channels
    .map((channel) =>
      Math.round(channel * 255)
        .toString(16)
        .padStart(2, "0"),
    )
    .join("")}`;
}

export function tokenVariable(group: keyof Theme, name: string) {
  // SAFETY: Panda generates its token paths from these public theme entries.
  return token.var(`${group}.${name}` as Parameters<typeof token.var>[0]);
}

const byName = new Intl.Collator("en", { numeric: true });

export function readTokenGroups(theme: Theme, themeName: ThemeName): Array<TokenGroup> {
  const rows = metadata[themeName === "forest" ? "light" : themeName];
  const names = new Map(rows.map(({ name, sourceName }) => [sourceName, name]));
  const details = new Map(rows.map((row) => [row.name, row]));

  // SAFETY: groupLabels has exactly the public Theme keys.
  const groups = Object.keys(groupLabels) as Array<keyof Theme>;

  return groups.map((key) => ({
    entries: Object.entries<string>(theme[key])
      .map(([name, value]) => {
        const row = details.get(name);

        const pairings = [
          { label: "Text", sources: row?.text_contrast_pairing },
          { label: "Controls", sources: row?.uicontrol_contrast_pairing },
          {
            label: "Data visualization",
            sources:
              row && "data_visualization_contrast_pairing" in row
                ? row.data_visualization_contrast_pairing
                : undefined,
          },
        ].flatMap(({ label, sources }) =>
          sources ? [{ label, names: sources.flatMap((source) => names.get(source) ?? []) }] : [],
        );

        return {
          alternate: alternateValue(value),
          description: row?.description,
          name,
          pairings,
          value,
          variable: tokenVariable(key, name),
        };
      })
      .toSorted((left, right) => byName.compare(left.name, right.name)),
    key,
  }));
}

function normalizeName(value: string) {
  return value.toLowerCase().replaceAll(/[\s_-]+/g, "");
}

export function filterTokenGroups(groups: Array<TokenGroup>, query: string, category: string) {
  const search = query.toLowerCase().replaceAll(/\s+/g, "");
  const nameQuery = normalizeName(query);

  return groups.flatMap(({ entries, key }) => {
    if (category && category !== key) {
      return [];
    }

    const matches = search
      ? entries.filter(
          ({ alternate, name, value, variable }) =>
            (nameQuery &&
              (normalizeName(name).includes(nameQuery) ||
                normalizeName(variable).includes(nameQuery))) ||
            value.toLowerCase().replaceAll(/\s+/g, "").includes(search) ||
            alternate?.includes(search),
        )
      : entries;

    return matches.length ? [{ entries: matches, key }] : [];
  });
}
