import { Box, Checkbox, InlineControlGroup } from "@insert-ui/react";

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
        <Checkbox>Voice</Checkbox>
        <Checkbox>SMS</Checkbox>
        <Checkbox>Fax</Checkbox>
      </InlineControlGroup>
    </Box>
  );
}
