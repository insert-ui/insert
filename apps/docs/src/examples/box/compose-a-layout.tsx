import { Box, Text } from "@insert-ui/react";

export default function InvoiceSummary() {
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
        <Text as="h3">Invoice summary</Text>
      </Box>
      <Box backgroundColor="colorBackgroundPrimaryWeakest" padding="space40">
        Amount due
        <Box marginY="space30">
          <Box maxWidth="size20" padding="space30">
            $120.00
          </Box>
        </Box>
      </Box>
      <Box as="footer" backgroundColor="colorBackgroundPrimaryWeak" padding="space40">
        Due on 15 May
      </Box>
    </Box>
  );
}
