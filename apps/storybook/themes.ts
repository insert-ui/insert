import type { ThemeOverrides } from "@insert-ui/react/theme";

export const themeNames = ["light", "dark", "forest"];

/** Overrides of the light theme, so stories also show a theme that an app adds. */
export const forest: ThemeOverrides = {
  backgroundColors: {
    colorBackgroundBody: "#f1f8ef",
    colorBackgroundPrimary: "#1d6b3f",
    colorBackgroundPrimaryStrong: "#124a2b",
    colorBackgroundPrimaryWeakest: "#d9eeda",
  },
  borderColors: { colorBorderPrimary: "#1d6b3f", colorBorderPrimaryStrong: "#124a2b" },
  boxShadows: {
    shadowBorder: "0px 0px 0px 1px rgb(37.647% 41.961% 52.157%)",
    shadowFocus: "0 0 0 4px rgb(29 107 63 / 0.7)",
  },
  textColors: {
    colorText: "#14301f",
    colorTextLink: "#17603a",
    colorTextLinkStrong: "#0e3f25",
    colorTextWeak: "#4a6353",
  },
};
