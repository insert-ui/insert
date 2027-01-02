import { Box, HelpText, Label, TextArea } from "@insert-ui/react";
import { useId } from "react";

export default function Example() {
  const id = useId();

  return (
    <Box backgroundColor="colorBackgroundBody" padding="space50">
      <Label htmlFor={id}>Description</Label>
      <TextArea aria-describedby={id + "-help"} hasError id={id} name="text_error" />
      <HelpText id={id + "-help"} variant="error">
        Enter a description.
      </HelpText>
    </Box>
  );
}
