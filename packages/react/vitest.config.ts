import pandacss from "@pandacss/dev/postcss";
import { playwright } from "@vitest/browser-playwright";
import { defineConfig } from "vitest/config";

export default defineConfig({
  css: {
    postcss: {
      plugins: [pandacss({ codegen: false, configPath: "tests/browser/panda.config.ts" })],
    },
  },
  optimizeDeps: { include: ["react", "react-dom", "react-dom/client", "react/jsx-dev-runtime"] },
  test: {
    browser: {
      enabled: true,
      headless: true,
      instances: [{ browser: "chromium" }],
      provider: playwright(),
      screenshotFailures: false,
    },
    include: ["src/components/**/*.browser.tsx"],
  },
});
