import { Box, Flex } from "@insert-ui/react";

export default function WrapProperty() {
  return (
    <Flex wrap>
      <Flex basis="800px" shrink>
        <Box backgroundColor="colorBackgroundPrimaryWeak" flexGrow={1} padding="space40">
          Left area
        </Box>
      </Flex>
      <Flex>
        <Box backgroundColor="colorBackgroundPrimaryWeaker" flexGrow={1} padding="space40">
          Right area
        </Box>
      </Flex>
    </Flex>
  );
}
