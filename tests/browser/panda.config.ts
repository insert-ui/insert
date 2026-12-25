import { insertConfig } from "../../src/panda.ts";
import { createTheme, lightTheme } from "../../src/tokens/index.ts";

const brand = createTheme(lightTheme, { textColors: { colorText: "rgb(1 2 3)" } });

export default insertConfig(["./src/index.ts", "./tests/browser/**/*.browser.tsx"], { brand });
