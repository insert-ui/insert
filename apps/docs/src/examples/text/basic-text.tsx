import { Box, Text } from "@insert-ui/react";

export default function BasicText() {
  return (
    <Box backgroundColor="colorBackgroundBody" paddingBottom="space40">
      <Text
        as="p"
        color="colorTextSuccess"
        fontSize="fontSize30"
        fontWeight="fontWeightMedium"
        lineHeight="lineHeight30"
      >
        Hello
      </Text>
    </Box>
  );
}
