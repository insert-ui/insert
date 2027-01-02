import {
  Box,
  ProgressStepComplete,
  ProgressStepCurrent,
  ProgressStepError,
  ProgressStepIncomplete,
  ProgressStepSeparator,
  ProgressSteps,
} from "@insert-ui/react";
import { useState } from "react";

export default function UsageExample() {
  const [action, setAction] = useState("");

  return (
    <>
      <ProgressSteps>
        <ProgressStepComplete as="button" onClick={() => setAction("Sign up")}>
          Sign up
        </ProgressStepComplete>
        <ProgressStepSeparator />
        <ProgressStepError as="button" onClick={() => setAction("Validate email")}>
          Validate email
        </ProgressStepError>
        <ProgressStepSeparator />
        <ProgressStepCurrent as="button" onClick={() => setAction("Complete profile")}>
          Complete profile
        </ProgressStepCurrent>
        <ProgressStepSeparator />
        <ProgressStepIncomplete as="button" onClick={() => setAction("Add friends")}>
          Add friends
        </ProgressStepIncomplete>
        <ProgressStepSeparator />
        <ProgressStepIncomplete as="button" disabled onClick={() => setAction("Start event")}>
          Start event
        </ProgressStepIncomplete>
      </ProgressSteps>
      <Box role="status">{action && `Selected ${action}`}</Box>
    </>
  );
}
