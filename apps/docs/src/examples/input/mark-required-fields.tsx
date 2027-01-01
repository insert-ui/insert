import { Box, Input, Label, RequiredDot, Text } from "@insert-ui/react";
import { useId } from "react";

export default function MarkRequiredFields() {
  const id = useId();

  return (
    <Box backgroundColor="colorBackgroundBody" padding="space50">
      <Text as="p" marginBottom="space40">
        <RequiredDot decorative display="inline-flex" /> Required field
      </Text>
      <Label htmlFor={id} required>
        Email address
      </Label>
      <Input
        aria-describedby={id + "-help"}
        autoComplete="email"
        id={id}
        name="email_address"
        placeholder="example@twilio.com"
        required
        type="email"
      />
      <Text as="p" color="colorTextWeak" id={id + "-help"} marginTop="space20">
        Use your work email address.
      </Text>
    </Box>
  );
}
