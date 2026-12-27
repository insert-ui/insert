import type { Preset } from "@pandacss/dev";
import type { Theme } from "../tokens/types.ts";

export function createSemanticTokens(theme: Theme) {
  return Object.fromEntries(
    Object.entries(theme).map(([group, values]) => [
      group,
      Object.fromEntries(Object.entries<string>(values).map(([name, value]) => [name, { value }])),
    ]),
  );
}

/**
 * Create a Panda preset that adds named themes to Insert's light and dark themes. Select a theme
 * with `data-panda-theme`.
 */
export function themePreset(themes: Record<string, Theme>): Preset {
  return {
    name: "insert-themes",
    // Without extend, Panda replaces the list of generated themes and drops light and dark.
    staticCss: { extend: { themes: Object.keys(themes) } },
    themes: {
      extend: Object.fromEntries(
        Object.entries(themes).map(([name, theme]) => [
          name,
          { semanticTokens: createSemanticTokens(theme) },
        ]),
      ),
    },
  };
}
