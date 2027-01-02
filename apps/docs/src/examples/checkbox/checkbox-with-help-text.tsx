import { Checkbox } from "@insert-ui/react";

export default function CheckboxWithHelpText() {
  return (
    <Checkbox
      helpText="This checks the certificate for all requests that Twilio sends."
      name="enabled"
      value="enabled"
    >
      Enable SSL certificate validation
    </Checkbox>
  );
}
