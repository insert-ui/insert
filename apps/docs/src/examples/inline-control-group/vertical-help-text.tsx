import { Checkbox, InlineControlGroup } from "@insert-ui/react";

export default function VerticalHelpText() {
  return (
    <InlineControlGroup helpText="Choose all that apply." legend="Phone number capabilities">
      <Checkbox>Voice</Checkbox>
      <Checkbox>SMS</Checkbox>
      <Checkbox>Fax</Checkbox>
    </InlineControlGroup>
  );
}
