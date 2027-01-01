import { ProgressBar, ProgressBarLabel } from "@insert-ui/react";
import { useId } from "react";

export default function FileUpload() {
  const id = useId();

  return (
    <>
      <ProgressBarLabel htmlFor={id} valueLabel="688 KB of 834 KB">
        mtn_sunrise.png
      </ProgressBarLabel>
      <ProgressBar id={id} maxValue={834} value={688} valueLabel="688 KB of 834 KB" />
    </>
  );
}
