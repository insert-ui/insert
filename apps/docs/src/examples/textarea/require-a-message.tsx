import { Box, Label, Text, TextArea } from "@insert-ui/react";
import { useId } from "react";

export default function Example() {
  const id = useId();

  return (
    <Box>
      <Label htmlFor={id} required>
        Message (at least 120 characters)
      </Label>
      <TextArea aria-describedby={id + "-help"} id={id} minLength={120} name="message" required />
      <Text as="p" color="colorTextWeak" id={id + "-help"} marginTop="space20">
        Enter at least 120 characters.
      </Text>
    </Box>
  );
}
