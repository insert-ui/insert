import { insertConfig } from "../src/styling/panda-config.ts";
import { createTheme, lightTheme, themePreset } from "../src/theme.ts";

const brand = createTheme(lightTheme, { textColors: { colorText: "rgb(1 2 3)" } });

const config = insertConfig(["./src/components/**/*.{ts,tsx}"]);

export default {
  ...config,
  // A style that only a Bun test uses could hide a rule missing from the browser tests.
  exclude: ["**/*.test.{ts,tsx}"],
  presets: [...config.presets, themePreset({ brand })],
};
