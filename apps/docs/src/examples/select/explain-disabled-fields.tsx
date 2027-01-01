import { Box, Label, Option, Select, Text } from "@insert-ui/react";
import { useId } from "react";

export default function ExplainDisabledFieldsExample() {
  const id = useId();

  return (
    <Box display="grid" gap="space60" gridTemplateColumns="minmax(0, 1fr)">
      <Box>
        <Text as="p" fontWeight="fontWeightBold" marginBottom="space30">
          Do
        </Text>
        <Label htmlFor={id + "-disabled_do"}>HTTP method</Label>
        <Select
          aria-describedby={id + "-help0"}
          disabled
          id={id + "-disabled_do"}
          name="disabled_do"
        >
          <Option value="get">GET</Option>
          <Option value="post">POST</Option>
          <Option value="put">PUT</Option>
        </Select>
        <Text as="p" color="colorTextWeak" id={id + "-help0"} marginTop="space20">
          Sign in again to change the HTTP method.
        </Text>
      </Box>
      <Box>
        <Text as="p" fontWeight="fontWeightBold" marginBottom="space30">
          Avoid
        </Text>
        <Label htmlFor={id + "-disabled_dont"}>Company</Label>
        <Select disabled id={id + "-disabled_dont"} name="disabled_dont">
          <Option value="get">Twilio</Option>
        </Select>
      </Box>
    </Box>
  );
}
