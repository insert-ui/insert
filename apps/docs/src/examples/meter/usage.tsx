import { Box, Meter, MeterLabel, Text } from "@insert-ui/react";
import { useId } from "react";

export default function MeterUsage() {
  const id = useId();
  const helpId = useId();

  return (
    <Box backgroundColor="colorBackgroundBody" maxWidth="size30" padding="space50">
      <MeterLabel htmlFor={id} valueLabel="50%">
        Label
      </MeterLabel>
      <Meter aria-describedby={helpId} id={id} value={50} />
      <Text as="p" color="colorTextWeak" id={helpId} marginTop="space20">
        Help text
      </Text>
    </Box>
  );
}
