import { InlineCode, Stack, Text } from "@insert-ui/react";

export default function ApiKey() {
  return (
    <Stack alignItems="start" gap="space30" orientation="vertical">
      <Text as="div" fontWeight="fontWeightMedium">
        API Key
      </Text>
      <InlineCode>WQC0000001111111122234444444</InlineCode>
    </Stack>
  );
}
