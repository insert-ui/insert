import { Box, Label, Option, Select, Text } from "@insert-ui/react";
import { useId } from "react";

export default function KeepHelpShortExample() {
  const id = useId();

  return (
    <Box display="grid" gap="space60" gridTemplateColumns="minmax(0, 1fr)">
      <Box>
        <Text as="p" fontWeight="fontWeightBold" marginBottom="space30">
          Do
        </Text>
        <Label htmlFor={id + "-help_text_length_do"}>HTTP method</Label>
        <Select
          aria-describedby={id + "-help0"}
          id={id + "-help_text_length_do"}
          name="help_text_length_do"
        >
          <Option value="get">GET</Option>
          <Option value="post">POST</Option>
          <Option value="put">PUT</Option>
        </Select>
        <Text as="p" color="colorTextWeak" id={id + "-help0"} marginTop="space20">
          HTTP action for voice webhook.
        </Text>
      </Box>
      <Box>
        <Text as="p" fontWeight="fontWeightBold" marginBottom="space30">
          Avoid
        </Text>
        <Label htmlFor={id + "-help_text_length_dont"}>HTTP method</Label>
        <Select
          aria-describedby={id + "-help1"}
          id={id + "-help_text_length_dont"}
          name="help_text_length_dont"
        >
          <Option value="get">GET</Option>
          <Option value="post">POST</Option>
          <Option value="put">PUT</Option>
        </Select>
        <Text as="p" color="colorTextWeak" id={id + "-help1"} marginTop="space20">
          HTTP action for voice webhook. This will be used to manage an incoming call. Please also
          configure your fallback url and method in case the primary handler fails.
        </Text>
      </Box>
    </Box>
  );
}
