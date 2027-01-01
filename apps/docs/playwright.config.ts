import { defineConfig } from "playwright/test";

const baseURL = "http://localhost:5184";

export default defineConfig({
  outputDir: "node_modules/.cache/playwright",
  testDir: "./tests",
  use: { baseURL },
  webServer: {
    command: "vite preview --port 5184 --strictPort",
    url: `${baseURL}/box`,
  },
});
