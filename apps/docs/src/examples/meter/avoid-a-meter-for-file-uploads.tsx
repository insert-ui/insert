import { Box, Meter, MeterLabel } from "@insert-ui/react";
import { useId } from "react";

export default function FileUpload() {
  const id = useId();

  return (
    <Box backgroundColor="colorBackgroundBody" maxWidth="size30" padding="space50">
      <MeterLabel htmlFor={id}>File upload status</MeterLabel>
      <Meter id={id} value={23} />
    </Box>
  );
}
