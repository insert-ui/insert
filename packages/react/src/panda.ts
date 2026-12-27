import { defineConfig, type PropertyConfig } from "@pandacss/dev";
import { lightTheme, darkTheme } from "./tokens/index.ts";
import { createSemanticTokens, themePreset } from "./theme-preset.ts";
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
    preflight: false,
    presets: [themePreset({ dark: darkTheme, light: lightTheme })],
    shorthands: true,
    strictPropertyValues: true,
    strictTokens: true,
    theme: {
      breakpoints: { lg: "1232px", md: "1024px", sm: "400px" },
      semanticTokens: createSemanticTokens(lightTheme),
    },
    utilities,
  });
}
