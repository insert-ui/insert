import { Checkbox, CheckboxGroup } from "@insert-ui/react";

export default function DisabledCheckboxGroup() {
  return (
    <CheckboxGroup disabled legend="Capabilities" name="capabilities" orientation="horizontal">
      <Checkbox value="voice">Voice</Checkbox>
      <Checkbox value="fax">Fax</Checkbox>
      <Checkbox value="sms">SMS</Checkbox>
    </CheckboxGroup>
  );
}
