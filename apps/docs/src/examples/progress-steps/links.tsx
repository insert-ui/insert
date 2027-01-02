import {
  Box,
  ProgressStepComplete,
  ProgressStepCurrent,
  ProgressStepError,
  ProgressStepIncomplete,
  ProgressSteps,
} from "@insert-ui/react";

export default function LinksExample() {
  return (
    <Box aria-label="Sign-up steps" as="nav">
      <ProgressSteps>
        <ProgressStepComplete as="a" href="#buttons">
          Sign up
        </ProgressStepComplete>
        <ProgressStepError as="a" href="#static-steps">
          Validate email
        </ProgressStepError>
        <ProgressStepCurrent as="a" href="#vertical-steps">
          Complete profile
        </ProgressStepCurrent>
        <ProgressStepIncomplete as="a" href="#additional-content">
          Add friends
        </ProgressStepIncomplete>
      </ProgressSteps>
    </Box>
  );
}
