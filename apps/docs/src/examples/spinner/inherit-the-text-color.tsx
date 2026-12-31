import { Spinner, Text } from "@insert-ui/react";

export default function InverseMessage() {
  return (
    <Text
      alignItems="center"
      backgroundColor="colorBackgroundBodyInverse"
      borderRadius="borderRadius20"
      color="colorTextInverse"
      display="flex"
      gap="space20"
      padding="space30"
    >
      <Spinner decorative />
      Now loading
    </Text>
  );
}
