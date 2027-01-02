import IconCircleCheckFilled from "@tabler/icons-react/icons/IconCircleCheckFilled";
import type { JSX } from "react";
import { ProgressStep, type StepProps } from "./progress-step.tsx";

export type ProgressStepCompleteProps = StepProps & {
  i18nCompleteLabel?: string;
};

export function ProgressStepComplete({
  element = "PROGRESS_STEP_COMPLETE",
  i18nCompleteLabel = "Completed",
  ...props
}: ProgressStepCompleteProps): JSX.Element {
  return (
    <ProgressStep
      {...props}
      element={element}
      icon={IconCircleCheckFilled}
      status="complete"
      statusLabel={i18nCompleteLabel}
    />
  );
}
