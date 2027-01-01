import { Box, Flex } from "@insert-ui/react";

export default function Composition() {
  return (
    <Flex overflowWrap="anywhere">
      <Flex>
        <Box backgroundColor="colorBackgroundPrimaryWeak" height="size20" padding="space40">
          Left sidebar area
        </Box>
      </Flex>
      <Flex grow>
        <Box
          backgroundColor="colorBackgroundPrimaryWeaker"
          flexGrow={1}
          height="size20"
          padding="space40"
        >
          Content area
        </Box>
      </Flex>
      <Flex>
        <Box backgroundColor="colorBackgroundPrimaryWeak" height="size20" padding="space40">
          Right sidebar area
        </Box>
      </Flex>
    </Flex>
  );
}
