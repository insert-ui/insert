import { Box, InlineControlGroup } from "@insert-ui/react";

export default function HorizontalErrorText() {
  return (
    <Box backgroundColor="colorBackgroundBody" padding="space50">
      <InlineControlGroup
        errorText="Select a capability to continue."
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
    </Box>
  );
}
