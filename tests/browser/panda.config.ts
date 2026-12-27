import { insertConfig } from "../../src/panda.ts";
import { createTheme, lightTheme, themePreset } from "../../src/theme.ts";

const brand = createTheme(lightTheme, { textColors: { colorText: "rgb(1 2 3)" } });

const config = insertConfig(["./src/index.ts", "./tests/browser/**/*.browser.tsx"]);

export default { ...config, presets: [...config.presets, themePreset({ brand })] };
