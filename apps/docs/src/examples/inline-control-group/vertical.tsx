import { Checkbox, InlineControlGroup } from "@insert-ui/react";

export default function Vertical() {
  return (
    <InlineControlGroup legend="Phone number capabilities">
      <Checkbox>Voice</Checkbox>
      <Checkbox>SMS</Checkbox>
      <Checkbox>Fax</Checkbox>
    </InlineControlGroup>
  );
}
