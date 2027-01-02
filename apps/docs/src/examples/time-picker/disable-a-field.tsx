import { Box, HelpText, Label, TimePicker } from "@insert-ui/react";
import { useId } from "react";

export default function DisableAField() {
  const id = useId();

  return (
    <Box backgroundColor="colorBackgroundBody" padding="space50">
      <Label disabled htmlFor={id}>
        Set a curfew for your child
      </Label>
      <TimePicker aria-describedby={id + "-help"} disabled id={id} />
      <HelpText id={id + "-help"}>Choose a time.</HelpText>
    </Box>
  );
}
