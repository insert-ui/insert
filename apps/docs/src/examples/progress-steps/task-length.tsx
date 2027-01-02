import {
  Box,
  ProgressStepComplete,
  ProgressStepCurrent,
  ProgressStepIncomplete,
  ProgressSteps,
  Stack,
} from "@insert-ui/react";

export default function TaskLengthExample() {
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
          <ProgressStepComplete as="div">Name</ProgressStepComplete>
          <ProgressStepCurrent as="div">Email</ProgressStepCurrent>
          <ProgressStepIncomplete as="div">Password</ProgressStepIncomplete>
        </ProgressSteps>
      </Box>
    </Stack>
  );
}
