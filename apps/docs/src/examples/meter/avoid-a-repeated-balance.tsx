import { Box, Meter, MeterLabel, Text } from "@insert-ui/react";
import { useId } from "react";

export default function RepeatedBalance() {
  const id = useId();
  const helpId = useId();

  return (
    <Box backgroundColor="colorBackgroundBody" maxWidth="size30" padding="space50">
      <MeterLabel htmlFor={id} valueLabel="$1,259 of $1,500 (84%)">
        Balance
      </MeterLabel>
      <Meter
        aria-describedby={helpId}
        aria-valuetext="$1,259 of $1,500"
        id={id}
        maxLabel="$1,500"
        maxValue={1500}
        minLabel="$0"
        minValue={0}
        value={1259}
      />
      <Text as="p" color="colorTextWeak" id={helpId} marginTop="space20">
        The full balance of $1,500 is due at the end of the billing cycle.
      </Text>
    </Box>
  );
}
