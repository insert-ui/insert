import { Radio, RadioGroup } from "@insert-ui/react";

export default function AboutRadioGroup() {
  return (
    <RadioGroup
      helpText="The profile sets which networks your SIMs can use and how you pay."
      legend="Choose Network Access Profile"
      name="network"
    >
      <Radio value="lowest">Select lowest priced networks globally</Radio>
      <Radio value="existing">Select existing network access profile</Radio>
      <Radio defaultChecked value="new">
        Create new network access profile
      </Radio>
    </RadioGroup>
  );
}
