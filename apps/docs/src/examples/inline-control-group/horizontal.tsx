import { Checkbox, InlineControlGroup } from "@insert-ui/react";

export default function Horizontal() {
  return (
    <InlineControlGroup legend="Phone number capabilities" orientation="horizontal">
      <Checkbox>Voice</Checkbox>
      <Checkbox>SMS</Checkbox>
      <Checkbox>Fax</Checkbox>
    </InlineControlGroup>
  );
}
