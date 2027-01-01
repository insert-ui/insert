import { Box, Text, Truncate } from "@insert-ui/react";

const message = "Some very long text to truncate";

export default function Example() {
  return (
    <Box maxWidth="size20">
      <Text as="p">
        <Truncate title={message}>{message}</Truncate>
      </Text>
    </Box>
  );
}
