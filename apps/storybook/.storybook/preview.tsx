import { Box } from "@insert-ui/react";
import addonA11y from "@storybook/addon-a11y";
import { definePreview } from "@storybook/react-vite";
import { themeNames } from "../themes.ts";
import "./styles.css";

export default definePreview({
  addons: [addonA11y()],
  decorators: [
    (Story, { globals }) => (
      <Box
        backgroundColor="colorBackgroundBody"
        color="colorText"
        colorScheme="colorScheme"
        data-panda-theme={globals.theme}
        display="grid"
        fontFamily="fontFamilyText"
        gridTemplateColumns="minmax(0, 1fr)"
        gridTemplateRows="minmax(100vh, auto)"
      >
        <Box padding={["space50", null, "space90"]}>
          <Story />
        </Box>
      </Box>
    ),
  ],
  globalTypes: {
    theme: {
      toolbar: { dynamicTitle: true, icon: "paintbrush", items: themeNames, title: "Theme" },
    },
  },
  initialGlobals: { theme: "light" },
  parameters: { a11y: { test: "error" }, layout: "fullscreen" },
});
