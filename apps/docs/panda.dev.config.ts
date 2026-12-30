import { insertConfig } from "../../packages/react/src/styling/panda-config.ts";
import { createTheme, lightTheme, themePreset } from "../../packages/react/src/theme.ts";
import { forest } from "../storybook/themes.ts";
import { docs } from "./themes.ts";

const config = insertConfig([
  "../../packages/react/src/components/**/*.{ts,tsx}",
  "./src/**/*.tsx",
]);

export default {
  ...config,
  exclude: ["**/*.{browser,stories,test,types}.{ts,tsx}"],
  presets: [
    ...config.presets,
    themePreset({ docs: createTheme(lightTheme, docs), forest: createTheme(lightTheme, forest) }),
  ],
};
