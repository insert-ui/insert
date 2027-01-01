import { DetailText, ProgressBar, ProgressBarLabel } from "@insert-ui/react";
import { useId } from "react";

export default function Registration() {
  const id = useId();
  const help = useId();

  return (
    <>
      <ProgressBarLabel disabled htmlFor={id} valueLabel="80%">
        Campaign registration
      </ProgressBarLabel>
      <ProgressBar aria-describedby={help} disabled id={id} value={80} />
      <DetailText id={help}>
        Your profile is in review. You will receive an email about your application status in 3 to 5
        business days.
      </DetailText>
    </>
  );
}
