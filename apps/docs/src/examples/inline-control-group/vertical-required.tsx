import { Checkbox, InlineControlGroup } from "@insert-ui/react";

export default function VerticalRequired() {
  return (
    <InlineControlGroup i18nRequiredLabel="Required" legend="Phone number capabilities" required>
      <Checkbox>Voice</Checkbox>
      <Checkbox>SMS</Checkbox>
      <Checkbox>Fax</Checkbox>
    </InlineControlGroup>
  );
}
