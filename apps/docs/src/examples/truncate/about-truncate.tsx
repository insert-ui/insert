import { Box, Text, Truncate } from "@insert-ui/react";

const message = "Black Lives Matter. We stand with the Black community.";

export default function Example() {
  return (
    <Box maxWidth="size30">
      <Text as="p">
        <Truncate title={message}>{message}</Truncate>
      </Text>
    </Box>
  );
}
