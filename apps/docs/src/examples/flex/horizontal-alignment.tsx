import { Box, Flex } from "@insert-ui/react";

export default function HorizontalAlignment() {
  return (
    <Flex hAlignContent="center" vertical>
      <Flex>
        <Box backgroundColor="colorBackgroundPrimaryWeak" flexGrow={1} padding="space40">
          Left area
        </Box>
      </Flex>
      <Flex>
        <Box
          backgroundColor="colorBackgroundPrimaryWeaker"
          padding="space40"
          width={["size20", "size30"]}
        >
          Right area
        </Box>
      </Flex>
    </Flex>
  );
}
