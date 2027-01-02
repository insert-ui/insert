import { Radio, RadioGroup } from "@insert-ui/react";
import { useState } from "react";

export default function Controlled() {
  const [value, setValue] = useState("lowest");

  return (
    <RadioGroup
      helpText="The profile sets which networks your SIMs can use and how you pay."
      legend="Choose Network Access Profile"
      name="controlled"
      onChange={setValue}
      value={value}
    >
      <Radio value="lowest">Select lowest priced networks globally</Radio>
      <Radio value="existing">Select existing network access profile</Radio>
      <Radio value="new">Create new network access profile</Radio>
    </RadioGroup>
  );
}
