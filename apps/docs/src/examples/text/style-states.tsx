import { Text } from "@insert-ui/react";

export default function SectionLink() {
  return (
    <Text
      _focusVisible={{ boxShadow: "shadowFocus" }}
      _hover={{ color: "colorTextLinkStrong" }}
      as="a"
      color="colorTextLink"
      href="#style-a-custom-component"
      justifySelf="start"
      textDecoration="underline"
    >
      Style a custom component
    </Text>
  );
}
