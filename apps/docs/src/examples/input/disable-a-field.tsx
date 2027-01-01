import { Box, Input, Label, Text } from "@insert-ui/react";
import { useId } from "react";

export default function DisableAField() {
  const id = useId();

  return (
    <Box backgroundColor="colorBackgroundBody" padding="space50">
      <Label disabled htmlFor={id}>
        Email address
      </Label>
      <Input
        aria-describedby={id + "-help"}
        autoComplete="email"
        disabled
        id={id}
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
