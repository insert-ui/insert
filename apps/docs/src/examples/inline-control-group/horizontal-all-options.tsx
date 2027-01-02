import { Box, InlineControlGroup } from "@insert-ui/react";

export default function HorizontalAllOptions() {
  return (
    <Box backgroundColor="colorBackgroundBody" padding="space50">
      <InlineControlGroup
        errorText="Select a capability to continue."
        helpText="Choose at least one capability."
        i18nRequiredLabel="Required"
        legend="Phone number capabilities"
        orientation="horizontal"
        required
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
    </Box>
  );
}
