import { HelpText, Input, Label } from "@insert-ui/react";
import { useId } from "react";

export default function WarningHelpText() {
  const id = useId();

  return (
    <>
      <Label htmlFor={id}>Email address</Label>
      <Input
        aria-describedby={id + "-help"}
        defaultValue="paste@abc.com"
        id={id}
        name="email_address"
        placeholder="example@twilio.com"
        type="email"
      />
      <HelpText id={id + "-help"} variant="warning">
        This external address may miss team updates. Use your work email address.
      </HelpText>
    </>
  );
}
