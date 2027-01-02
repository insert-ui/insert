import { Checkbox, CheckboxGroup, Badge, Box } from "@insert-ui/react";

export default function CheckboxWithSuffix() {
  return (
    <CheckboxGroup
      helpText="Select at least one status to see results."
      legend="Call log status"
      name="call logs status"
    >
      <Checkbox value="busy">
        <Box alignItems="center" as="span" columnGap="space30" display="flex">
          Busy{" "}
          <Badge as="span" size="small" variant="new">
            New
          </Badge>
        </Box>
      </Checkbox>
      <Checkbox value="canceled">Canceled</Checkbox>
      <Checkbox value="completed">Completed</Checkbox>
      <Checkbox value="queued">Queued</Checkbox>
    </CheckboxGroup>
  );
}
