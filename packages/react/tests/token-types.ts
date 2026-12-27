import {
  createTheme,
  darkTheme,
  lightTheme,
  type BackgroundColorToken,
  type TextColorToken,
} from "../src/tokens/index.ts";

createTheme(lightTheme, {
  backgroundColors: { colorBackgroundBrand10: "#123456" },
  fonts: { fontFamilyCode: "'Geist Mono', monospace" },
  spacings: { space40: "1rem" },
});

createTheme(darkTheme, { colorSchemes: { colorScheme: "light dark" } });

const background: BackgroundColorToken = "colorBackground";

const text: TextColorToken = "colorText";

// @ts-expect-error Text names cannot enter a background prop.
const wrongCategory: BackgroundColorToken = text;

// @ts-expect-error Palette names are private.
const privateColor: BackgroundColorToken = "paletteBlue50";

// @ts-expect-error A text key cannot override background colors.
createTheme(lightTheme, { backgroundColors: { colorText: "red" } });

// @ts-expect-error Removed names cannot be overridden.
createTheme(lightTheme, { backgroundColors: { colorBackgroundSubaccount: "red" } });

// @ts-expect-error Values must be CSS strings, including numeric categories.
createTheme(lightTheme, { spacings: { space40: 12 } });

// @ts-expect-error Raw colors are not a public category.
createTheme(lightTheme, { colors: { colorGray0: "white" } });

void [background, wrongCategory, privateColor];
