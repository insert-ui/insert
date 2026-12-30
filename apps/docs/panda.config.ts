import { createTheme, lightTheme, themePreset } from "@insert-ui/react/theme";
import { defineConfig } from "@pandacss/dev";
import { forest } from "../storybook/themes.ts";
import { docs } from "./themes.ts";

export default defineConfig({
  designSystem: "@insert-ui/react",
  include: ["./src/**/*.tsx"],
  presets: [
    themePreset({ docs: createTheme(lightTheme, docs), forest: createTheme(lightTheme, forest) }),
  ],
});
