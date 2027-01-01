import { Box, Label, Option, Select, Text } from "@insert-ui/react";
import { useId } from "react";

export default function ChooseASafeDefaultExample() {
  const id = useId();

  return (
    <Box display="grid" gap="space60" gridTemplateColumns="minmax(0, 1fr)">
      <Box>
        <Text as="p" fontWeight="fontWeightBold" marginBottom="space30">
          Do
        </Text>
        <Label htmlFor={id + "-reversible_do"}>Caller ID</Label>
        <Select id={id + "-reversible_do"} name="reversible_do">
          <Option value="">Choose a Caller ID</Option>
          <Option value="+14155552287">+1(415) 555-CATS</Option>
          <Option value="+14155553647">+1(415) 555-DOGS</Option>
        </Select>
      </Box>
      <Box>
        <Text as="p" fontWeight="fontWeightBold" marginBottom="space30">
          Avoid
        </Text>
        <Label htmlFor={id + "-reversible_dont"}>Gender</Label>
        <Select id={id + "-reversible_dont"} name="reversible_dont">
          <Option value="male">Male</Option>
          <Option value="female">Female</Option>
        </Select>
      </Box>
    </Box>
  );
}
