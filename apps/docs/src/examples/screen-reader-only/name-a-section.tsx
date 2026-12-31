import { Box, ScreenReaderOnly, Text } from "@insert-ui/react";

export default function Delivery() {
  return (
    <Box aria-labelledby="delivery-address" as="section">
      <ScreenReaderOnly as="h4" id="delivery-address">
        Delivery address
      </ScreenReaderOnly>
      <Text as="p">
        Alex Rivera
        <br />
        123 Market Street
        <br />
        San Francisco, CA 94105
      </Text>
    </Box>
  );
}
