import { defineConfig } from "@sitaggart/lint-config/oxlint";

export default defineConfig({
  overrides: [
    {
      files: ["tests/stylex-parity.mjs"],
      // These callbacks execute in Chromium through Playwright.
      env: { browser: true },
    },
  ],
});
