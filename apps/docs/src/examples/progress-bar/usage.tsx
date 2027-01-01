import { DetailText, ProgressBar, ProgressBarLabel } from "@insert-ui/react";
import { useId } from "react";

export default function Download() {
  const id = useId();
  const help = useId();

  return (
    <>
      <ProgressBarLabel htmlFor={id}>Downloading more RAM…</ProgressBarLabel>
      <ProgressBar aria-describedby={help} id={id} isIndeterminate />
      <DetailText id={help}>Increasing your RAM helps your computer run faster.</DetailText>
    </>
  );
}
