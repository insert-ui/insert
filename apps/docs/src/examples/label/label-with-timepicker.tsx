import { Box, Label, Text } from "@insert-ui/react";
import { useId } from "react";

export default function LabelWithTimepicker() {
  const id = useId();

  return (
    <Box
      backgroundColor="colorBackgroundBody"
      display="grid"
      gridTemplateColumns="minmax(0, 1fr)"
      padding="space50"
    >
      <Label htmlFor={id}>What time is your appointment?</Label>
      <Box aria-describedby={id + "-help"} as="input" id={id} minWidth="size0" type="time" />
      <Text as="p" color="colorTextWeak" id={id + "-help"} marginTop="space20">
        Select a time above.
      </Text>
    </Box>
  );
}
