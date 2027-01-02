import { Radio, RadioGroup } from "@insert-ui/react";
import { useState } from "react";

export default function GroupError() {
  const [value, setValue] = useState("");

  return (
    <RadioGroup
      errorText={value ? undefined : "Select an exit criterion."}
      legend="Exit Criteria"
      name="group-error"
      onChange={setValue}
      value={value}
    >
      <Radio value="automation">Contacts have received all emails in the automation</Radio>
      <Radio value="entry">Contacts no longer meet entry criteria</Radio>
    </RadioGroup>
  );
}
