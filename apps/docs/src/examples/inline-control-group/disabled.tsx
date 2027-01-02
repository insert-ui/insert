import { Checkbox, InlineControlGroup } from "@insert-ui/react";

export default function Disabled() {
  return (
    <InlineControlGroup disabled legend="Unavailable capabilities">
      <Checkbox disabled>Voice</Checkbox>
      <Checkbox disabled>SMS</Checkbox>
      <Checkbox disabled>Fax</Checkbox>
    </InlineControlGroup>
  );
}
