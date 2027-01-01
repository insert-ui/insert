import { DetailText, ProgressBar, ProgressBarLabel, Separator } from "@insert-ui/react";
import { useId } from "react";

export default function FileConversion() {
  const upload = useId();
  const conversion = useId();
  const help = useId();

  return (
    <>
      <ProgressBarLabel htmlFor={upload}>Uploading sunrise_video.mov…</ProgressBarLabel>
      <ProgressBar aria-describedby={help} id={upload} isIndeterminate />
      <Separator marginY="space60" orientation="horizontal" />
      <ProgressBarLabel htmlFor={conversion}>Converting files…</ProgressBarLabel>
      <ProgressBar aria-describedby={help} id={conversion} isIndeterminate />
      <DetailText id={help}>
        Connection lost. Check your connection and refresh the page to see the latest progress.
      </DetailText>
    </>
  );
}
