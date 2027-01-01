import { AspectRatio, Box } from "@insert-ui/react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ component: AspectRatio, title: "Aspect Ratio" });

export const Default = meta.story({
  args: {
    children: (
      <Box
        aria-label="Brand color"
        backgroundColor="colorBackgroundBrand"
        inset={0}
        position="absolute"
        role="img"
      />
    ),
    ratio: "4:3",
  },
  render: (args) => (
    <Box
      borderColor="colorBorderWeaker"
      borderStyle="solid"
      borderWidth="borderWidth10"
      maxWidth="size40"
      padding="space30"
    >
      <AspectRatio {...args} />
    </Box>
  ),
});
