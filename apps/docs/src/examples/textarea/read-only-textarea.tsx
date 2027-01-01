import { Box, Label, TextArea } from "@insert-ui/react";
import { useId } from "react";

export default function Example() {
  const id = useId();

  return (
    <Box>
      <Label htmlFor={id}>Description (read-only)</Label>
      <TextArea
        id={id}
        name="text_readonly"
        readOnly
        value="Paste is a design system used to build accessible, consistent, and high quality customer experiences at Twilio. Paste is open source and contributions are welcome."
      />
    </Box>
  );
}
