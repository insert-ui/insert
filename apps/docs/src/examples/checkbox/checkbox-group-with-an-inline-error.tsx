import { Checkbox, CheckboxGroup } from "@insert-ui/react";

export default function CheckboxGroupWithAnInlineError() {
  return (
    <CheckboxGroup errorText="Select at least one option." legend="API key permissions" name="api">
      <Checkbox value="full_access">Full access</Checkbox>
      <Checkbox value="restricted_access">Restricted access</Checkbox>
    </CheckboxGroup>
  );
}
