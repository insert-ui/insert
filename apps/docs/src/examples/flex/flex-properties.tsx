import { Box, Flex } from "@insert-ui/react";

export default function FlexProperties() {
  return (
    <Flex>
      <Flex basis="1px" grow shrink>
        <Box backgroundColor="colorBackgroundPrimaryWeak" flexGrow={1} padding="space40">
          Left area
        </Box>
      </Flex>
      <Flex basis="1px" grow shrink>
        <Box backgroundColor="colorBackgroundPrimaryWeaker" flexGrow={1} padding="space40">
          Right area
        </Box>
      </Flex>
    </Flex>
  );
}
