import { Box, Separator, Text } from "@insert-ui/react";

export default function VerticalSeparator() {
  return (
    <Box
      backgroundColor="colorBackgroundBody"
      display="flex"
      gap={["space20", "space40"]}
      paddingX={["space20", null, "space50"]}
      paddingY="space50"
    >
      <Text as="span">Option 1</Text>
      <Separator orientation="vertical" />
      <Text as="span">Option 2</Text>
      <Separator orientation="vertical" />
      <Text as="span">Option 3</Text>
      <Separator orientation="vertical" />
      <Text as="span">Option 4</Text>
      <Separator orientation="vertical" />
      <Text as="span">Option 5</Text>
    </Box>
  );
}
