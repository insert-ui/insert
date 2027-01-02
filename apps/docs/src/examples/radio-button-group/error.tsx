import { Box, RadioButton, RadioButtonGroup } from "@insert-ui/react";

export default function Language() {
  return (
    <Box overflowX="auto" padding="space20">
      <RadioButtonGroup
        attached
        errorText="Select a programming language."
        helpText="Select the language with which you are most familiar."
        legend="What is your preferred programming language?"
        name="language"
      >
        <RadioButton value="js">JavaScript</RadioButton>
        <RadioButton value="py">Python</RadioButton>
        <RadioButton value="c">C++</RadioButton>
      </RadioButtonGroup>
    </Box>
  );
}
