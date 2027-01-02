import { Radio, RadioGroup } from "@insert-ui/react";
import { useState } from "react";

export default function PreSelectedValue() {
  const [value, setValue] = useState("accountSid");

  return (
    <RadioGroup
      legend="How should we identify your account?"
      name="pre-selected-value"
      onChange={setValue}
      value={value}
    >
      <Radio value="accountSid">Account SID</Radio>
      <Radio value="messageSid">Message SID</Radio>
    </RadioGroup>
  );
}
