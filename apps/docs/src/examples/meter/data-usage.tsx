import { Box, Meter, MeterLabel } from "@insert-ui/react";
import { useId } from "react";

export default function DataUsage() {
  const id = useId();

  return (
    <Box backgroundColor="colorBackgroundBody" maxWidth="size30" padding="space50">
      <MeterLabel htmlFor={id}>Data usage</MeterLabel>
      <Meter id={id} value={79} />
    </Box>
  );
}
