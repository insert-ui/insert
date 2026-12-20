import { defineConfig, parse } from "@terrazzo/parser";
import { transformCSSValue, type TransformCSSValueOptions } from "@terrazzo/token-tools/css";
import { z } from "zod";
import { readSource } from "./read-token-source.ts";
import {
  companionSchema,
  dimensionSchema,
  metadataSchema,
  sourceSchema,
  type CompanionTheme,
  type Dimension,
  type Metadata,
  type TokenSource,
} from "./token-schema.ts";

export interface TokenRow {
  metadata: Metadata;
  name: string;
  value: string;
}

export interface TokenSources {
  companion: z.infer<typeof companionSchema>;
  dark: TokenSource;
  light: TokenSource;
}

export async function readTokenSources(): Promise<TokenSources> {
  const [light, dark, companion] = await Promise.all([
    readSource(new URL("../tokens/light.json", import.meta.url)),
    readSource(new URL("../tokens/dark.json", import.meta.url)),
    readSource(new URL("../tokens/css.json", import.meta.url)),
  ]);

  return {
    companion: companionSchema.parse(companion),
    dark: sourceSchema.parse(dark),
    light: sourceSchema.parse(light),
  };
}

function readDimension(
  id: string,
  values: TokenSource["private"],
  seen = new Set<string>(),
): Dimension {
  if (seen.has(id)) {
    throw new Error(`Cyclic negative-spacing reference: ${id}`);
  }

  seen.add(id);

  if (!id.startsWith("private.")) {
    throw new Error(`Negative spacing must use a private dimension: ${id}`);
  }

  const token = values[id.slice(8)];

  if (token?.$type !== "dimension") {
    throw new Error(`${id}: expected a dimension`);
  }

  const alias = z.string().safeParse(token.$value);

  if (alias.success) {
    const reference = /^\{([^}]+)\}$/.exec(alias.data)?.[1];

    if (!reference) {
      throw new Error(`${id}: invalid dimension reference`);
    }

    return readDimension(reference, values, seen);
  }

  return dimensionSchema.parse(token.$value);
}

function createNegativeTokens(
  entries: CompanionTheme["negative"],
  values: TokenSource["private"],
): TokenSource["tokens"] {
  return Object.fromEntries(
    Object.entries(entries).map(([name, entry]) => {
      const dimension = readDimension(entry.negate, values);

      if (entry.metadata.category !== "spacing" || !/^spaceNegative\d+$/.test(name)) {
        throw new Error(`Invalid negative spacing: ${name}`);
      }

      return [
        name,
        {
          $description: entry.description ?? undefined,
          $extensions: { "app.insert": entry.metadata },
          $type: "dimension",
          $value: { ...dimension, value: -dimension.value },
        },
      ];
    }),
  );
}

function createCSSRows(entries: CompanionTheme["css"], theme: string): Array<TokenRow> {
  return Object.entries(entries).map(([name, { description, metadata, value }]) => {
    const valid =
      (name === "colorScheme" && metadata.category === "color-scheme" && value === theme) ||
      (name === "borderRadiusCircle" &&
        metadata.category === "radius" &&
        /^\d+(\.\d+)?%$/.test(value)) ||
      (name === "fontSizeBase" &&
        metadata.category === "font-size" &&
        /^\d+(\.\d+)?%$/.test(value));

    if (!valid) {
      throw new Error(`Unsupported CSS companion entry: ${name}`);
    }

    return { metadata: { ...metadata, description }, name, value };
  });
}

export async function resolveTokens(
  sources: TokenSources,
  theme: "light" | "dark",
): Promise<Array<TokenRow>> {
  const { companion, dark, light } = sources;
  const privateDark = { ...light.private, ...dark.private };
  const darkNegatives = { ...companion.light.negative, ...companion.dark.negative };

  for (const name of Object.keys(darkNegatives)) {
    if (Object.hasOwn(light.tokens, name) || Object.hasOwn(dark.tokens, name)) {
      throw new Error(`Duplicate derived token: ${name}`);
    }
  }

  const resolver = {
    modifiers: {
      theme: {
        contexts: {
          dark: [
            {
              ...dark,
              tokens: { ...dark.tokens, ...createNegativeTokens(darkNegatives, privateDark) },
            },
          ],
          light: [],
        },
        default: "light",
      },
    },
    resolutionOrder: [{ $ref: "#/sets/base" }, { $ref: "#/modifiers/theme" }],
    sets: {
      base: {
        sources: [
          {
            ...light,
            tokens: {
              ...light.tokens,
              ...createNegativeTokens(companion.light.negative, light.private),
            },
          },
        ],
      },
    },
    version: "2025.10",
  };

  const config = defineConfig(
    { lint: { rules: { "core/consistent-naming": "off" } } },
    { cwd: new URL("../", import.meta.url) },
  );

  const parsed = await parse(
    { filename: new URL("../tokens/resolver.json", import.meta.url), src: resolver },
    { config },
  );

  const tokens = parsed.resolver.apply({ theme });

  const options: TransformCSSValueOptions = {
    permutation: { theme },
    tokensSet: tokens,
    transformAlias: (token) => z.string().parse(transformCSSValue(token, options)),
  };

  const rows: Array<TokenRow> = Object.values(tokens).flatMap((token) => {
    if (!token.id.startsWith("tokens.")) {
      return [];
    }

    const value = z.string().parse(transformCSSValue(token, options));

    if (value.includes("{private.") || value.includes("var(--private")) {
      throw new Error(`Unresolved value: ${token.id}`);
    }

    const metadata = metadataSchema.parse(token.$extensions?.["app.insert"]);

    return [
      {
        metadata: { ...metadata, description: token.$description },
        name: token.id.slice(7),
        value,
      },
    ];
  });

  let css = companion.light.css;

  if (theme === "dark") {
    css = { ...css, ...companion.dark.css };
  }

  rows.push(...createCSSRows(css, theme));
  const names = new Set<string>();
  const sourceNames = new Set(rows.map((row) => row.metadata.sourceName));

  for (const row of rows) {
    if (!/^[a-z][a-zA-Z0-9]*$/.test(row.name) || names.has(row.name)) {
      throw new Error(`Duplicate or invalid public name: ${row.name}`);
    }

    names.add(row.name);

    for (const pairings of [
      row.metadata.text_contrast_pairing,
      row.metadata.uicontrol_contrast_pairing,
      row.metadata.data_visualization_contrast_pairing,
    ]) {
      if (pairings?.some((pair) => !sourceNames.has(pair))) {
        throw new Error(`Dangling contrast pairing: ${row.name}`);
      }
    }

    row.metadata = metadataSchema.parse(
      Object.fromEntries(Object.entries(row.metadata).filter(([, value]) => value != null)),
    );
  }

  return rows.sort((left, right) => left.name.localeCompare(right.name, "en"));
}
