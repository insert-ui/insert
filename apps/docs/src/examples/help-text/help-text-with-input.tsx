import { HelpText, Input, Label } from "@insert-ui/react";
import { useId } from "react";

export default function HelpTextWithInput() {
  const id = useId();

  return (
    <>
      <Label htmlFor={id} required>
        Email address
      </Label>
      <Input
        aria-describedby={id + "-help"}
        id={id}
        name="email_address"
        placeholder="example@twilio.com"
        required
        type="email"
      />
      <HelpText id={id + "-help"}>Use your work email address.</HelpText>
    </>
  );
}
