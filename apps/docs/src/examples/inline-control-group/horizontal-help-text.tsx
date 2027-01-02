import { Checkbox, InlineControlGroup } from "@insert-ui/react";

export default function HorizontalHelpText() {
  return (
    <InlineControlGroup
      helpText="Choose all that apply."
      legend="Phone number capabilities"
      orientation="horizontal"
    >
      <Checkbox>Voice</Checkbox>
      <Checkbox>SMS</Checkbox>
      <Checkbox>Fax</Checkbox>
    </InlineControlGroup>
  );
}
