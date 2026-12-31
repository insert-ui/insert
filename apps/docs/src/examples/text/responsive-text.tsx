import { Text } from "@insert-ui/react";

export default function ResponsiveText() {
  return (
    <Text
      as="p"
      backgroundColor="colorBackgroundBody"
      color={["colorText", "colorTextSuccess", "colorTextError"]}
      fontSize={["fontSize20", "fontSize40", "fontSize60"]}
      lineHeight={["lineHeight20", "lineHeight40", "lineHeight60"]}
    >
      Hello
    </Text>
  );
}
