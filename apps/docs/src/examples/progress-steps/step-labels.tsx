import {
  Box,
  ProgressStepComplete,
  ProgressStepCurrent,
  ProgressStepIncomplete,
  ProgressSteps,
  Stack,
} from "@insert-ui/react";

export default function StepLabelsExample() {
  return (
    <Stack gap="space60" orientation="vertical">
      <Box>
        <Box fontWeight="fontWeightBold">Do</Box>
        <ProgressSteps orientation="vertical">
          <ProgressStepComplete as="div">Create profile</ProgressStepComplete>
          <ProgressStepCurrent as="div">Register brand</ProgressStepCurrent>
          <ProgressStepIncomplete as="div">Register campaign</ProgressStepIncomplete>
        </ProgressSteps>
      </Box>
      <Box>
        <Box fontWeight="fontWeightBold">Avoid</Box>
        <ProgressSteps orientation="vertical">
          <ProgressStepComplete as="div">
            Business profile for your primary business account
          </ProgressStepComplete>
          <ProgressStepCurrent as="div">A2P brand</ProgressStepCurrent>
          <ProgressStepIncomplete as="div">Finalize campaign registration</ProgressStepIncomplete>
        </ProgressSteps>
      </Box>
    </Stack>
  );
}
