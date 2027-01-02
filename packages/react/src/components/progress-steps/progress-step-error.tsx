import IconAlertCircleFilled from "@tabler/icons-react/icons/IconAlertCircleFilled";
import type { JSX } from "react";
import { ProgressStep, type StepProps } from "./progress-step.tsx";

export type ProgressStepErrorProps = StepProps & {
  i18nErrorLabel?: string;
};

export function ProgressStepError({
  element = "PROGRESS_STEP_ERROR",
  i18nErrorLabel = "Error",
  ...props
}: ProgressStepErrorProps): JSX.Element {
  return (
    <ProgressStep
      {...props}
      element={element}
      icon={IconAlertCircleFilled}
      status="error"
      statusLabel={i18nErrorLabel}
    />
  );
}
