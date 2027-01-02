import { Radio, RadioGroup } from "@insert-ui/react";
import { useState } from "react";

export default function VerticallyStackedRadioGroup() {
  const [value, setValue] = useState("");

  return (
    <RadioGroup
      helpText="We recommend at least two weeks."
      legend="When should your campaign run?"
      name="vertically-stacked-radio-group"
      onChange={setValue}
      value={value}
    >
      <Radio value="ongoing">Run my ads as ongoing</Radio>
      <Radio value="enddate">Set a start and end date</Radio>
    </RadioGroup>
  );
}
