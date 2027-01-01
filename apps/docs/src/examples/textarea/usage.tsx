import { Box, Label, Text, TextArea } from "@insert-ui/react";
import { useId } from "react";

export default function Example() {
  const id = useId();

  return (
    <Box>
      <Label htmlFor={id} required>
        foo
      </Label>
      <TextArea aria-describedby={id + "-help"} id={id} name="foo" placeholder="foo" required />
      <Text as="p" color="colorTextWeak" id={id + "-help"} marginTop="space20">
        Enter some text.
      </Text>
    </Box>
  );
}
