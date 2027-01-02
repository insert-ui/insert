import { InlineControlGroup } from "@insert-ui/react";

export default function HorizontalHelpText() {
  return (
    <InlineControlGroup
      helpText="Choose all that apply."
      legend="Phone number capabilities"
      orientation="horizontal"
    >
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
