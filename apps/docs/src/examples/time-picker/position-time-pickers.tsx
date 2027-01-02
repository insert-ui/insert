import { Box, HelpText, Label, Stack, TimePicker } from "@insert-ui/react";
import { useId } from "react";

export default function PositionTimePickers() {
  const id = useId();

  return (
    <Stack gap="space80" orientation="vertical">
      <Box>
        <Label htmlFor={id + "-now"}>What time is it now?</Label>
        <TimePicker aria-describedby={id + "-now-help"} id={id + "-now"} />
        <HelpText id={id + "-now-help"}>Select a time above.</HelpText>
      </Box>
      <Box>
        <Label htmlFor={id + "-before"}>What time was it 5 minutes ago?</Label>
        <TimePicker aria-describedby={id + "-before-help"} id={id + "-before"} />
        <HelpText id={id + "-before-help"}>Select a time above.</HelpText>
      </Box>
    </Stack>
  );
}
