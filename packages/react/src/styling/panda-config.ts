import { defineConfig, type PropertyConfig } from "@pandacss/dev";
import { lightTheme, darkTheme } from "../tokens/index.ts";
import { createSemanticTokens, themePreset } from "./theme-preset.ts";
import { categories, expand, shorthands } from "./contract.ts";
import { states } from "./states.ts";

const utilities: Record<string, PropertyConfig> = Object.fromEntries(
  Object.entries(categories).map(([name, values]) => [name, { values }]),
);

const namesByProperty = Map.groupBy(Object.entries(shorthands), ([, property]) => property);

for (const [property, names] of namesByProperty) {
  utilities[property] = {
    ...utilities[property],
    className: property.replaceAll(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`),
    shorthand: names.map(([shorthand]) => shorthand),
  };
}

for (const [name, properties] of Object.entries(expand)) {
  utilities[name] = {
    ...utilities[name],
    transform: (value: string) =>
      // SAFETY: Each target comes from the fixed list of CSS properties in expand.
      Object.fromEntries(properties.map((property) => [property, value])) as Partial<
        Record<(typeof properties)[number], string>
      >,
  };
}

// Panda ranks size level with blockSize and inlineSize, then sorts by name. This internal name sorts
// before both, so the narrower props win. StyleProps leaves it out.
utilities.baseInsertSize = { ...utilities.size, shorthand: "size" };

export function insertConfig(include: Array<string>) {
  return defineConfig({
    conditions: Object.fromEntries(
      Object.entries(states).map(([key, value]) => [key.slice(1), value]),
    ),
    // Node cannot resolve Panda's extensionless imports when it renders the installed package.
    forceImportExtension: true,
    include,
    jsxFramework: "react",
    jsxMatchTag: [{ tag: "Box" }, { tag: "Text" }],
    patterns: {
      inlineControlFields: {
        jsx: ["InlineControlGroup"],
        properties: { fieldStyleProps: { type: "string" } },
        // Separate base scopes let Panda extract the same property on the group and fields.
        transform: ({ fieldStyleProps, ...props }) => ({
          ...props,
          base: {
            ...fieldStyleProps,
            base: {
              columnGap: fieldStyleProps?.marginRight,
              rowGap: fieldStyleProps?.marginTop,
            },
          },
        }),
      },
    },
    preflight: false,
    presets: [themePreset({ dark: darkTheme, light: lightTheme })],
    shorthands: true,
    strictPropertyValues: true,
    strictTokens: true,
    theme: {
      breakpoints: { lg: "1232px", md: "1024px", sm: "400px" },
      keyframes: {
        insertModalFade: { from: { opacity: 0 }, to: { opacity: 1 } },
        insertModalScale: { from: { transform: "scale(0.675)" }, to: { transform: "scale(1)" } },
        insertSkeletonLoader: {
          "0%": { transform: "translateX(-100%) skew(155deg)" },
          "50%, 100%": { transform: "translateX(100%) skew(155deg)" },
        },
        insertSliderFocus: {
          to: {
            "--insert-slider-outline": "transparent",
            boxShadow: "token(boxShadows.shadowFocus)",
          },
        },
      },
      semanticTokens: createSemanticTokens(lightTheme),
    },
    utilities,
  });
}
