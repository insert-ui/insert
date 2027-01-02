import { Box, HelpText, Label, TextArea } from "@insert-ui/react";
import { useId } from "react";

export default function Example() {
  const id = useId();

  return (
    <Box>
      <Label htmlFor={id} required>
        foo
      </Label>
      <TextArea aria-describedby={id + "-help"} id={id} name="foo" placeholder="foo" required />
      <HelpText id={id + "-help"}>Enter some text.</HelpText>
    </Box>
  );
}
