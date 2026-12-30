import pandacss from "@pandacss/dev/postcss";
import { defineMain } from "@storybook/react-vite/node";
import { mergeConfig } from "vite";

export default defineMain({
  addons: ["@storybook/addon-a11y"],
  core: { disableTelemetry: true },
  features: {
    // Its toolbar button has no effect, because the theme sets the background.
    backgrounds: false,
    // Box and Text have hundreds of style props, which would fill the controls panel.
    docgenServer: false,
    sidebarOnboardingChecklist: false,
  },
  framework: "@storybook/react-vite",
  stories: ["../../../packages/react/src/**/*.stories.tsx"],
  typescript: { reactDocgen: false },
  viteFinal(config, { configType }) {
    const usesBuiltPackage = configType === "PRODUCTION";

    return mergeConfig(config, {
      css: {
        postcss: {
          plugins: [
            pandacss({
              codegen: false,
              configPath: usesBuiltPackage ? "panda.config.ts" : "panda.dev.config.ts",
            }),
          ],
        },
      },
      resolve: { conditions: usesBuiltPackage ? [] : ["@insert-ui/source"] },
    });
  },
});
