import { Box, Label, TimePicker } from "@insert-ui/react";
import { useId } from "react";

export default function CompositionNotes() {
  const id = useId();

  return (
    <Box backgroundColor="colorBackgroundBody" padding="space50">
      <Label htmlFor={id}>What time is it locally?</Label>
      <TimePicker id={id} />
    </Box>
  );
}
