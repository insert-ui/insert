import { Box, HelpText, Input, Label } from "@insert-ui/react";
import { useId } from "react";

export default function SuccessHelpText() {
  const id = useId();

  return (
    <Box backgroundColor="colorBackgroundBody" padding="space50">
      <Label htmlFor={id}>Email address</Label>
      <Input
        aria-describedby={id + "-help"}
        defaultValue="paste@twilio.com"
        id={id}
        name="email_address"
        placeholder="example@twilio.com"
        type="email"
      />
      <HelpText id={id + "-help"} variant="success">
        Valid work email address.
      </HelpText>
    </Box>
  );
}
