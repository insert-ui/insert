import { createTheme, lightTheme, themePreset } from "@insert-ui/react/theme";
import { defineConfig } from "@pandacss/dev";
import { forest } from "./themes.ts";

// `storybook build` uses the built package, set up as an app sets it up.
export default defineConfig({
  designSystem: "@insert-ui/react",
  include: [
    "../docs/src/examples/{inline-control-group,visual-picker}/*.tsx",
    "../../packages/react/src/**/*.stories.tsx",
    "./.storybook/preview.tsx",
  ],
  presets: [themePreset({ forest: createTheme(lightTheme, forest) })],
});
