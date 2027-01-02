import { Radio, RadioGroup } from "@insert-ui/react";
import { useState } from "react";

export default function RequiredUsage() {
  const [value, setValue] = useState("on");

  return (
    <RadioGroup
      helpText="This setting controls certificate validation for all requests from Twilio."
      i18nRequiredLabel="(required)"
      legend="SSL Certificate Validation"
      name="ssl"
      onChange={setValue}
      required
      value={value}
    >
      <Radio value="on">Validation on</Radio>
      <Radio value="off">Validation off</Radio>
    </RadioGroup>
  );
}
