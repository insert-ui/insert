import { Box, ProgressBar } from "@insert-ui/react";
import { useId } from "react";

export default function OtherLabels() {
  const id = useId();

  return (
    <>
      <Box id={id}>Using aria-labelledby</Box>
      <ProgressBar aria-labelledby={id} value={30} />
      <Box marginTop="space40">Using aria-label</Box>
      <ProgressBar aria-label="Using aria-label" value={50} />
    </>
  );
}
