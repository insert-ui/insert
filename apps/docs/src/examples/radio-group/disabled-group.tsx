import { Radio, RadioGroup } from "@insert-ui/react";

export default function DisabledGroup() {
  return (
    <RadioGroup disabled legend="Exit Criteria" name="disabled-group" value="disabled_automation">
      <Radio value="disabled_automation">Contacts have received all emails in the automation</Radio>
      <Radio value="disabled_entry">Contacts no longer meet entry criteria</Radio>
    </RadioGroup>
  );
}
