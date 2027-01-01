import { Box, Label, TextArea } from "@insert-ui/react";
import { useId } from "react";

export default function Example() {
  const id = useId();

  return (
    <Box display="grid" gap="space80">
      <Box>
        <Label htmlFor={id}>Header</Label>
        <TextArea id={id} name="header" placeholder="Ahoy, World!" />
      </Box>
      <Box>
        <Label htmlFor={id + "-footer"}>Footer</Label>
        <TextArea id={id + "-footer"} name="footer" placeholder="Bon voyage" />
      </Box>
    </Box>
  );
}
