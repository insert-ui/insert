import { Box, Label, Stack, Text, TimePicker } from "@insert-ui/react";
import { useId } from "react";

export default function PositionTimePickers() {
  const id = useId();

  return (
    <Stack gap="space80" orientation="vertical">
      <Box>
        <Label htmlFor={id + "-now"}>What time is it now?</Label>
        <TimePicker aria-describedby={id + "-now-help"} id={id + "-now"} />
        <Text as="p" color="colorTextWeak" id={id + "-now-help"} marginTop="space20">
          Select a time above.
        </Text>
      </Box>
      <Box>
        <Label htmlFor={id + "-before"}>What time was it 5 minutes ago?</Label>
        <TimePicker aria-describedby={id + "-before-help"} id={id + "-before"} />
        <Text as="p" color="colorTextWeak" id={id + "-before-help"} marginTop="space20">
          Select a time above.
        </Text>
      </Box>
    </Stack>
  );
}
