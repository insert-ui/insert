import { Box, Label, TextArea } from "@insert-ui/react";
import { useId } from "react";

export default function Example() {
  const id = useId();

  return (
    <Box>
      <Label htmlFor={id}>Details</Label>
      <TextArea id={id} name="details" />
    </Box>
  );
}
