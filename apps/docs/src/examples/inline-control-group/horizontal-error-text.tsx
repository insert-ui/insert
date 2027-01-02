import { Box, Checkbox, InlineControlGroup } from "@insert-ui/react";

export default function HorizontalErrorText() {
  return (
    <Box backgroundColor="colorBackgroundBody" padding="space50">
      <InlineControlGroup
        errorText="Select a capability to continue."
        legend="Phone number capabilities"
        orientation="horizontal"
      >
        <Checkbox>Voice</Checkbox>
        <Checkbox>SMS</Checkbox>
        <Checkbox>Fax</Checkbox>
      </InlineControlGroup>
    </Box>
  );
}
