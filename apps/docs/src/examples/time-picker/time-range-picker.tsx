import { Box, Label, Stack, TimePicker } from "@insert-ui/react";
import { useId } from "react";

export default function TimeRangePicker() {
  const id = useId();

  return (
    <Stack gap="space80" orientation={["vertical", "horizontal"]}>
      <Box>
        <Label htmlFor={id + "-start"}>Start time</Label>
        <TimePicker id={id + "-start"} name="start" />
      </Box>
      <Box>
        <Label htmlFor={id + "-end"}>End time</Label>
        <TimePicker id={id + "-end"} name="end" />
      </Box>
    </Stack>
  );
}
