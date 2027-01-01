import { ProgressBar, ProgressBarLabel } from "@insert-ui/react";
import { useId } from "react";

export default function BirthdayReplies() {
  const id = useId();

  return (
    <>
      <ProgressBarLabel htmlFor={id} valueLabel="21 friends accepted">
        Friends coming to your birthday
      </ProgressBarLabel>
      <ProgressBar
        formatOptions={{ maximumFractionDigits: 0, minimumFractionDigits: 0 }}
        id={id}
        maxValue={30}
        value={21}
        valueLabel="21 friends accepted"
      />
    </>
  );
}
