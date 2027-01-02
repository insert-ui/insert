import { insertConfig } from "../../packages/react/src/styling/panda-config.ts";
import { createTheme, lightTheme, themePreset } from "../../packages/react/src/theme.ts";
import { forest } from "./themes.ts";

const config = insertConfig([
  "../../packages/react/src/components/**/*.{ts,tsx}",
  "../../packages/react/src/tokens/*.stories.tsx",
  "./.storybook/preview.tsx",
  "../docs/src/examples/{inline-control-group,visual-picker}/*.tsx",
]);

// `storybook dev` and the story checks use the package source, so an edit shows without a build.
export default {
  ...config,
  exclude: ["**/*.{browser,test,types}.{ts,tsx}"],
  presets: [...config.presets, themePreset({ forest: createTheme(lightTheme, forest) })],
};
