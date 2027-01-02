import { Box, Label, Text, TimePicker } from "@insert-ui/react";
import { useId } from "react";

export default function KeepATimeReadable() {
  const id = useId();

  return (
    <Box backgroundColor="colorBackgroundBody" padding="space50">
      <Label htmlFor={id}>What’s your favorite time of day?</Label>
      <TimePicker aria-describedby={id + "-help"} id={id} readOnly value="13:00" />
      <Text as="p" color="colorTextWeak" id={id + "-help"} marginTop="space20">
        Choose a time.
      </Text>
    </Box>
  );
}
