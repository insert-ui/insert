import IconCircle from "@tabler/icons-react/icons/IconCircle";
import type { JSX } from "react";
import { ProgressStep, type StepProps } from "./progress-step.tsx";

export type ProgressStepCurrentProps = StepProps & {
  i18nCurrentLabel?: string;
};

export function ProgressStepCurrent({
  element = "PROGRESS_STEP_CURRENT",
  i18nCurrentLabel = "Current",
  ...props
}: ProgressStepCurrentProps): JSX.Element {
  return (
    <ProgressStep
      {...props}
      element={element}
      icon={IconCircle}
      status="current"
      statusLabel={i18nCurrentLabel}
    />
  );
}
