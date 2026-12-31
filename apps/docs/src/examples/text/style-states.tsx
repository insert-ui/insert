import { Box, Text } from "@insert-ui/react";

export default function SectionLink() {
  return (
    <Box>
      <Text
        _focusVisible={{ boxShadow: "shadowFocus" }}
        _hover={{ color: "colorTextLinkStrong" }}
        as="a"
        color="colorTextLink"
        href="#style-a-custom-component"
        textDecoration="underline"
      >
        Style a custom component
      </Text>
    </Box>
  );
}
