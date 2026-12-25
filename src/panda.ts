import { defineConfig, type PropertyConfig } from "@pandacss/dev";
import { lightTheme, darkTheme, type Theme } from "./tokens/index.ts";
import { axes, categories, expand } from "./styling/contract.ts";
import { states } from "./styling/states.ts";

const utilities: Record<string, PropertyConfig> = Object.fromEntries(
  Object.entries(categories).map(([name, values]) => [name, { values }]),
);

for (const [shorthand, property] of Object.entries(axes)) {
  const className = property.replaceAll(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
  utilities[property] = { ...utilities[property], className, shorthand };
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

function tokens(theme: Theme) {
  return Object.fromEntries(
    Object.entries(theme).map(([group, values]) => [
      group,
      Object.fromEntries(Object.entries(values).map(([key, value]) => [key, { value }])),
    ]),
  );
}

export function insertConfig(include: Array<string>, overrides: Record<string, Theme> = {}) {
  const themes = Object.fromEntries(
    Object.entries({ dark: darkTheme, light: lightTheme, ...overrides }).map(([name, theme]) => [
      name,
      { semanticTokens: tokens(theme) },
    ]),
  );

  return defineConfig({
    conditions: Object.fromEntries(
      Object.entries(states).map(([key, value]) => [key.slice(1), value]),
    ),
    include,
    jsxFramework: "react",
    jsxMatchTag: [{ tag: "Box" }, { tag: "Text" }],
    preflight: false,
    shorthands: true,
    staticCss: { themes: Object.keys(themes) },
    strictPropertyValues: true,
    strictTokens: true,
    theme: {
      breakpoints: { lg: "1232px", md: "1024px", sm: "400px" },
      semanticTokens: tokens(lightTheme),
    },
    themes,
    utilities,
  });
}
