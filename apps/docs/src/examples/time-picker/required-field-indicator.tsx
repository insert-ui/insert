import { Box, HelpText, Label, RequiredDot, Text, TimePicker } from "@insert-ui/react";
import { useId } from "react";

export default function RequiredFieldIndicator() {
  const id = useId();

  return (
    <Box backgroundColor="colorBackgroundBody" padding="space50">
      <Text as="p" marginBottom="space40">
        <RequiredDot decorative display="inline-flex" /> Required field
      </Text>
      <Label htmlFor={id} required>
        What time is your workday over?
      </Label>
      <TimePicker aria-describedby={id + "-help"} id={id} required />
      <HelpText id={id + "-help"}>Select a time.</HelpText>
    </Box>
  );
}
