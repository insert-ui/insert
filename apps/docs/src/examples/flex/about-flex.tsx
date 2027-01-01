import { Box, Flex } from "@insert-ui/react";

export default function AboutFlex() {
  return (
    <Flex>
      <Flex>
        <Box backgroundColor="colorBackgroundPrimaryWeak" padding="space40">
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
