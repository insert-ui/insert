import { Box, Checkbox, InlineControlGroup } from "@insert-ui/react";

export default function VerticalErrorText() {
  return (
    <Box backgroundColor="colorBackgroundBody" padding="space50">
      <InlineControlGroup
        errorText="Select a capability to continue."
        legend="Phone number capabilities"
      >
        <Checkbox>Voice</Checkbox>
        <Checkbox>SMS</Checkbox>
        <Checkbox>Fax</Checkbox>
      </InlineControlGroup>
    </Box>
  );
}
