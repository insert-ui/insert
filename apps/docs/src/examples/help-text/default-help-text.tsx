import { HelpText, Input, Label } from "@insert-ui/react";
import { useId } from "react";

export default function DefaultHelpText() {
  const id = useId();

  return (
    <>
      <Label htmlFor={id}>Email address</Label>
      <Input
        aria-describedby={id + "-help"}
        id={id}
        name="email_address"
        placeholder="example@twilio.com"
        type="email"
      />
      <HelpText id={id + "-help"} variant="default">
        Use your work email address.
      </HelpText>
    </>
  );
}
