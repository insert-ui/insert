import { Box, HelpText, Label, Option, Select } from "@insert-ui/react";
import { useId } from "react";

export default function SelectWithInlineErrorExample() {
  const id = useId();

  return (
    <Box backgroundColor="colorBackgroundBody" padding="space50">
      <Label htmlFor={id + "-inline_error_demo"}>Emergency caller ID</Label>
      <Select aria-describedby={id + "-help0"} hasError id={id + "-inline_error_demo"}>
        <Option value="cats">(415) 555-CATS</Option>
        <Option value="dogs">(415) 555-DOGS</Option>
        <Option value="mice">(415) 555-MICE</Option>
      </Select>
      <HelpText id={id + "-help0"} variant="error">
        This number is not set up for emergency calls. Choose a number that supports emergency
        calls.
      </HelpText>
    </Box>
  );
}
