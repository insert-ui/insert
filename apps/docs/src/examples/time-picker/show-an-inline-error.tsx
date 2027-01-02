import { Box, HelpText, Label, TimePicker } from "@insert-ui/react";
import { useId } from "react";

export default function ShowAnInlineError() {
  const id = useId();

  return (
    <Box backgroundColor="colorBackgroundBody" padding="space50">
      <Label htmlFor={id}>When does your workday start?</Label>
      <TimePicker aria-describedby={id + "-help"} hasError id={id} />
      <HelpText id={id + "-help"} variant="error">
        Select a time. Use your local time.
      </HelpText>
    </Box>
  );
}
