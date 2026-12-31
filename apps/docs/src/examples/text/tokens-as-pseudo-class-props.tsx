import { Box, Text } from "@insert-ui/react";

export default function TextStyleStates() {
  return (
    <Box>
      <Text
        _focusVisible={{ boxShadow: "shadowFocus" }}
        _hover={{ color: "colorTextLink", cursor: "pointer" }}
        aria-label="Hover over me! Go to style states"
        as="a"
        href="#style-states"
        textDecoration="underline"
      >
        Hover over me!
      </Text>
    </Box>
  );
}
