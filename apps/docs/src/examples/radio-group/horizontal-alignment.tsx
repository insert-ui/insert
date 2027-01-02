import { Radio, RadioGroup } from "@insert-ui/react";
import { useState } from "react";

export default function HorizontalAlignment() {
  const [value, setValue] = useState("credit");

  return (
    <RadioGroup
      legend="Select payment method"
      name="horizontal-alignment"
      onChange={setValue}
      orientation="horizontal"
      value={value}
    >
      <Radio value="credit">Credit Card</Radio>
      <Radio value="paypal">PayPal</Radio>
    </RadioGroup>
  );
}
