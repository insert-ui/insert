import {
  ProgressStepComplete,
  ProgressStepCurrent,
  ProgressStepError,
  ProgressStepIncomplete,
  ProgressSteps,
} from "@insert-ui/react";

export default function StaticStepsExample() {
  return (
    <ProgressSteps>
      <ProgressStepComplete as="div">Sign up</ProgressStepComplete>
      <ProgressStepError as="div">Validate email</ProgressStepError>
      <ProgressStepCurrent as="div">Complete profile</ProgressStepCurrent>
      <ProgressStepIncomplete as="div">Add friends</ProgressStepIncomplete>
    </ProgressSteps>
  );
}
