import { Box, Label, Text, TimePicker } from "@insert-ui/react";
import { useId } from "react";

export default function DisableAField() {
  const id = useId();

  return (
    <Box backgroundColor="colorBackgroundBody" padding="space50">
      <Label disabled htmlFor={id}>
        Set a curfew for your child
      </Label>
      <TimePicker aria-describedby={id + "-help"} disabled id={id} />
      <Text as="p" color="colorTextWeak" id={id + "-help"} marginTop="space20">
        Choose a time.
      </Text>
    </Box>
  );
}
