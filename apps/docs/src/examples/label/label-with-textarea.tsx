import { Box, Label, Text } from "@insert-ui/react";
import { useId } from "react";

export default function LabelWithTextarea() {
  const id = useId();

  return (
    <Box
      backgroundColor="colorBackgroundBody"
      display="grid"
      gridTemplateColumns="minmax(0, 1fr)"
      padding="space50"
    >
      <Label htmlFor={id} required>
        Message (at least 120 characters)
      </Label>
      <Box
        aria-describedby={id + "-help"}
        as="textarea"
        id={id}
        minLength={120}
        minWidth="size0"
        name="message"
        placeholder="Enter message"
        required
      />
      <Text as="p" color="colorTextWeak" id={id + "-help"} marginTop="space20">
        Enter at least 120 characters
      </Text>
    </Box>
  );
}
