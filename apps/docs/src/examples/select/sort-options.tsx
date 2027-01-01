import { Box, Label, Option, Select, Text } from "@insert-ui/react";
import { useId } from "react";

export default function SortOptionsExample() {
  const id = useId();

  return (
    <Box display="grid" gap="space60" gridTemplateColumns="minmax(0, 1fr)">
      <Box>
        <Text as="p" fontWeight="fontWeightBold" marginBottom="space30">
          Do
        </Text>
        <Label htmlFor={id + "-sort_do"}>Ascending numbers</Label>
        <Select id={id + "-sort_do"} name="sort_do">
          <Option value="1">1</Option>
          <Option value="100">100</Option>
          <Option value="100000">100,000</Option>
        </Select>
      </Box>
      <Box>
        <Text as="p" fontWeight="fontWeightBold" marginBottom="space30">
          Avoid
        </Text>
        <Label htmlFor={id + "-sort_dont"}>Random numbers</Label>
        <Select id={id + "-sort_dont"} name="sort_dont">
          <Option value="100000">100,000</Option>
          <Option value="1">1</Option>
          <Option value="100">100</Option>
        </Select>
      </Box>
    </Box>
  );
}
