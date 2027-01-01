import { AspectRatio, Box } from "@insert-ui/react";

export default function Usage() {
  return (
    <AspectRatio ratio="4:3">
      <Box inset={0} position="absolute">
        Test
      </Box>
    </AspectRatio>
  );
}
