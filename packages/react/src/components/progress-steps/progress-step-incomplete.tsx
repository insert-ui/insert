import IconCircleDashed from "@tabler/icons-react/icons/IconCircleDashed";
import type { JSX } from "react";
import { ProgressStep, type StepProps } from "./progress-step.tsx";

export type ProgressStepIncompleteProps = StepProps & {
  i18nIncompleteLabel?: string;
};

export function ProgressStepIncomplete({
  element = "PROGRESS_STEP_INCOMPLETE",
  i18nIncompleteLabel = "Incomplete",
  ...props
}: ProgressStepIncompleteProps): JSX.Element {
  return (
    <ProgressStep
      {...props}
      element={element}
      icon={IconCircleDashed}
      status="incomplete"
      statusLabel={i18nIncompleteLabel}
    />
  );
}
