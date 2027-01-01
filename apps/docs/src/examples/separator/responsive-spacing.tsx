import { Box, Separator, Stack, Text } from "@insert-ui/react";

export default function ResponsiveSpacing() {
  return (
    <Stack
      backgroundColor="colorBackgroundBody"
      gap={["space40", "space80"]}
      orientation="vertical"
      padding="space50"
    >
      <Box display="flex" gap={["space40", "space80"]}>
        <Text as="span">Option 1</Text>
        <Separator orientation="vertical" />
        <Text as="span">Option 2</Text>
      </Box>
      <Separator orientation="horizontal" />
      <Box display="flex" gap={["space40", "space80"]}>
        <Text as="span">Option 1</Text>
        <Separator orientation="vertical" />
        <Text as="span">Option 2</Text>
      </Box>
    </Stack>
  );
}
