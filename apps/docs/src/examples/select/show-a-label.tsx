import { Box, Label, Option, Select, Text } from "@insert-ui/react";
import { useId } from "react";

export default function ShowALabelExample() {
  const id = useId();

  return (
    <Box display="grid" gap="space60" gridTemplateColumns="minmax(0, 1fr)">
      <Box>
        <Text as="p" fontWeight="fontWeightBold" marginBottom="space30">
          Do
        </Text>
        <Label htmlFor={id + "-use_label_do"}>HTTP method</Label>
        <Select id={id + "-use_label_do"} name="use_label_do">
          <Option value="get">GET</Option>
          <Option value="post">POST</Option>
          <Option value="put">PUT</Option>
        </Select>
      </Box>
      <Box>
        <Text as="p" fontWeight="fontWeightBold" marginBottom="space30">
          Avoid
        </Text>
        <Select
          aria-label="HTTP method"
          id={id + "-use_label_dont"}
          insertBefore={<span>HTTP</span>}
          name="use_label_dont"
        >
          <Option value="get">GET</Option>
          <Option value="post">POST</Option>
          <Option value="put">PUT</Option>
        </Select>
      </Box>
    </Box>
  );
}
