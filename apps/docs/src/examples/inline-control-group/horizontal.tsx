import { InlineControlGroup } from "@insert-ui/react";

export default function Horizontal() {
  return (
    <InlineControlGroup legend="Phone number capabilities" orientation="horizontal">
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
