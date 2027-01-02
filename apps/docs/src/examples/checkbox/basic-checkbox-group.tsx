import { Checkbox, CheckboxGroup } from "@insert-ui/react";

export default function BasicCheckboxGroup() {
  return (
    <CheckboxGroup legend="Select the clients you want to test." name="desktop">
      <Checkbox value="apple_mail">Apple Mail</Checkbox>
      <Checkbox value="outlook">Outlook</Checkbox>
    </CheckboxGroup>
  );
}
