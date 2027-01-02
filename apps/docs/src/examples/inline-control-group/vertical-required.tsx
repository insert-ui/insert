import { InlineControlGroup } from "@insert-ui/react";

export default function VerticalRequired() {
  return (
    <InlineControlGroup i18nRequiredLabel="Required" legend="Phone number capabilities" required>
      <label>
        <input type="checkbox" /> Voice
      </label>
      <label>
        <input type="checkbox" /> SMS
      </label>
      <label>
        <input type="checkbox" /> Fax
      </label>
    </InlineControlGroup>
  );
}
