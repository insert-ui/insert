import { Box, RadioButton, RadioButtonGroup } from "@insert-ui/react";

export default function SendDay() {
  return (
    <Box overflowX="auto" padding="space20">
      <RadioButtonGroup
        attached
        helpText="The message will be sent on the day you choose."
        legend="Choose a day"
        name="day"
      >
        <RadioButton value="m">Mon</RadioButton>
        <RadioButton defaultChecked value="t">
          Tues
        </RadioButton>
        <RadioButton value="w">Wed</RadioButton>
        <RadioButton value="th">Thu</RadioButton>
        <RadioButton value="f">Fri</RadioButton>
      </RadioButtonGroup>
    </Box>
  );
}
