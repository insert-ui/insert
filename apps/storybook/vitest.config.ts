import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
import { playwright } from "@vitest/browser-playwright";
import { defineConfig } from "vitest/config";
import { themeNames } from "./themes.ts";

export default defineConfig({
  test: {
    // Contrast differs in each theme, so every story runs once per theme.
    projects: themeNames.map((theme) => ({
      plugins: [storybookTest({ initialGlobals: { theme } })],
      test: {
        browser: {
          enabled: true,
          headless: true,
          instances: [{ browser: "chromium" as const }],
          provider: playwright(),
        },
        name: theme,
      },
    })),
  },
});
