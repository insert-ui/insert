import { InlineControlGroup } from "@insert-ui/react";

export default function Disabled() {
  return (
    <InlineControlGroup disabled legend="Unavailable capabilities">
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
