import { InlineControlGroup } from "@insert-ui/react";

export default function Vertical() {
  return (
    <InlineControlGroup legend="Phone number capabilities">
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
