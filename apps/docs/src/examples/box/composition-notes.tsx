import { Box, Text } from "@insert-ui/react";

export default function CompositionNotes() {
  return (
    <Box
      as="article"
      borderColor="colorBorderPrimaryWeak"
      borderRadius="borderRadius20"
      borderStyle="solid"
      borderWidth="borderWidth10"
      color="colorText"
      overflow="hidden"
    >
      <Box as="header" backgroundColor="colorBackgroundPrimaryWeak" padding="space40">
        <Text as="h3">Header area</Text>
      </Box>
      <Box backgroundColor="colorBackgroundPrimaryWeakest" padding="space40">
        Body area
        <Box marginY="space30">
          <Box maxWidth="size20" padding="space30">
            An inner box with margin and padding
          </Box>
        </Box>
      </Box>
      <Box as="footer" backgroundColor="colorBackgroundPrimaryWeak" padding="space40">
        Footer area
      </Box>
    </Box>
  );
}
