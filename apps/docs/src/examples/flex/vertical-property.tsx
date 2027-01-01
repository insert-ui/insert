import { Box, Flex } from "@insert-ui/react";

export default function VerticalProperty() {
  return (
    <Flex vertical>
      <Flex grow>
        <Box backgroundColor="colorBackgroundPrimaryWeak" flexGrow={1} padding="space40">
          Left area
        </Box>
      </Flex>
      <Flex grow>
        <Box backgroundColor="colorBackgroundPrimaryWeaker" flexGrow={1} padding="space40">
          Right area
        </Box>
      </Flex>
    </Flex>
  );
}
