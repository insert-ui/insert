import { Box, Label, Text } from "@insert-ui/react";
import { useId } from "react";

export default function DisabledLabel() {
  const id = useId();

  return (
    <Box
      backgroundColor="colorBackgroundBody"
      display="grid"
      gridTemplateColumns="minmax(0, 1fr)"
      padding="space50"
    >
      <Label disabled htmlFor={id}>
        Email address
      </Label>
      <Box
        aria-describedby={id + "-help"}
        as="input"
        disabled
        id={id}
        minWidth="size0"
        name="email_address"
        placeholder="example@twilio.com"
        type="email"
      />
      <Text as="p" color="colorTextWeak" id={id + "-help"} marginTop="space20">
        Use your work email address.
      </Text>
    </Box>
  );
}
