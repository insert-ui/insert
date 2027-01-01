import { AspectRatio, Box } from "@insert-ui/react";

export default function ResizeAColorSwatch() {
  return (
    <Box
      borderColor="colorBorderWeak"
      borderStyle="solid"
      borderWidth="borderWidth10"
      maxWidth="size50"
      padding="space30"
    >
      <AspectRatio ratio="4:3">
        <Box
          aria-label="Brand color"
          backgroundColor="colorBackgroundBrand"
          inset={0}
          position="absolute"
          role="img"
        />
      </AspectRatio>
    </Box>
  );
}
