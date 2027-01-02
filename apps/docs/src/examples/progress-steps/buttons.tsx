import {
  Box,
  ProgressStepComplete,
  ProgressStepCurrent,
  ProgressStepError,
  ProgressStepIncomplete,
  ProgressSteps,
} from "@insert-ui/react";
import { useState } from "react";

export default function ButtonsExample() {
  const [action, setAction] = useState("");

  return (
    <>
      <ProgressSteps>
        <ProgressStepComplete as="button" onClick={() => setAction("Sign up")}>
          Sign up
        </ProgressStepComplete>
        <ProgressStepError as="button" onClick={() => setAction("Validate email")}>
          Validate email
        </ProgressStepError>
        <ProgressStepCurrent as="button" onClick={() => setAction("Complete profile")}>
          Complete profile
        </ProgressStepCurrent>
        <ProgressStepIncomplete as="button" onClick={() => setAction("Add friends")}>
          Add friends
        </ProgressStepIncomplete>
        <ProgressStepIncomplete as="button" disabled onClick={() => setAction("Start event")}>
          Start event
        </ProgressStepIncomplete>
      </ProgressSteps>
      <Box role="status">{action && `Selected ${action}`}</Box>
    </>
  );
}
