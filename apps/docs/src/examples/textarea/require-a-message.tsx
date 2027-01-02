import { Box, HelpText, Label, TextArea } from "@insert-ui/react";
import { useId } from "react";

export default function Example() {
  const id = useId();

  return (
    <Box>
      <Label htmlFor={id} required>
        Message (at least 120 characters)
      </Label>
      <TextArea aria-describedby={id + "-help"} id={id} minLength={120} name="message" required />
      <HelpText id={id + "-help"}>Enter at least 120 characters.</HelpText>
    </Box>
  );
}
