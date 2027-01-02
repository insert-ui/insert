import { Checkbox, CheckboxGroup } from "@insert-ui/react";

export default function RequiredCheckboxGroup() {
  return (
    <CheckboxGroup
      helpText="Select at least one notification. We can remind you when a buffer is nearly empty."
      i18nRequiredLabel="(required)"
      legend="Email notifications"
      name="email"
      required
    >
      <Checkbox value="empty_buffer">Empty buffer</Checkbox>
      <Checkbox value="newsletter">Newsletter</Checkbox>
      <Checkbox value="update_failures">Update failures</Checkbox>
    </CheckboxGroup>
  );
}
