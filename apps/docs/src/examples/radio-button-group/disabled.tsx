import { RadioButton, RadioButtonGroup } from "@insert-ui/react";

export default function Letter() {
  return (
    <RadioButtonGroup
      attached
      helpText="Don't get it wrong!"
      legend="Choose a letter"
      name="letter"
    >
      <RadioButton value="a">A</RadioButton>
      <RadioButton value="b">B</RadioButton>
      <RadioButton disabled value="c">
        C
      </RadioButton>
    </RadioButtonGroup>
  );
}
