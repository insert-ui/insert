import { Box, Stack, Text } from "@insert-ui/react";

export default function BotSetup() {
  return (
    <Stack gap={["space40", null, "space60"]} orientation={["vertical", null, "horizontal"]}>
      <Box backgroundColor="colorBackground" minWidth="size0" padding="space50">
        <Text as="h4" fontWeight="fontWeightBold">
          1. Create a bot
        </Text>
        <Text as="label" display="grid" gap="space20" marginTop="space40">
          Unique name (required)
          <Box as="input" minWidth="size0" placeholder="Your bot name" required type="text" />
        </Text>
      </Box>
      <Box backgroundColor="colorBackground" minWidth="size0" padding="space50">
        <Text as="h4" fontWeight="fontWeightBold">
          2. Copy the messaging URL
        </Text>
        <Text as="label" display="grid" gap="space20" marginTop="space40">
          Messaging URL
          <Box
            as="input"
            minWidth="size0"
            readOnly
            type="text"
            value="https://example.com/messages"
          />
        </Text>
      </Box>
    </Stack>
  );
}
