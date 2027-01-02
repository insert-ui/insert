import { Badge, Box, Radio, RadioGroup } from "@insert-ui/react";
import { useState } from "react";

export default function WithSuffix() {
  const [value, setValue] = useState("");

  return (
    <RadioGroup legend="Select date" name="with-suffix" onChange={setValue} value={value}>
      <Radio value="today">Today</Radio>
      <Radio value="last-15-days">Last 15 days</Radio>
      <Radio value="last-month">Last month</Radio>
      <Radio value="custom">
        <Box alignItems="center" as="span" columnGap="space30" display="flex">
          Custom{" "}
          <Badge as="span" size="small" variant="success">
            Premium
          </Badge>
        </Box>
      </Radio>
    </RadioGroup>
  );
}
