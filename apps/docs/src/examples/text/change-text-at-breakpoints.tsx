import { Text } from "@insert-ui/react";

export default function ResponsiveText() {
  return (
    <Text
      as="p"
      color={["colorTextWeak", null, "colorText"]}
      fontSize={["fontSize20", "fontSize40", "fontSize60"]}
      lineHeight={["lineHeight20", "lineHeight40", "lineHeight60"]}
    >
      Invoice summary
    </Text>
  );
}
