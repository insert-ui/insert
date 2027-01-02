import { Checkbox, InlineControlGroup } from "@insert-ui/react";

export default function HorizontalRequired() {
  return (
    <InlineControlGroup
      i18nRequiredLabel="Required"
      legend="Phone number capabilities"
      orientation="horizontal"
      required
    >
      <Checkbox>Voice</Checkbox>
      <Checkbox>SMS</Checkbox>
      <Checkbox>Fax</Checkbox>
    </InlineControlGroup>
  );
}
