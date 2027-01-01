import { Box, Meter, MeterLabel, Text } from "@insert-ui/react";
import { useId } from "react";

export default function AccountBalance() {
  const id = useId();
  const helpId = useId();

  return (
    <Box backgroundColor="colorBackgroundBody" maxWidth="size60" padding="space50">
      <MeterLabel htmlFor={id} valueLabel="$4,500.00">
        Account balance paid
      </MeterLabel>
      <Meter
        aria-describedby={helpId}
        aria-valuetext="$4,500.00 paid on a scale from $2,000.00 to $50,000.00"
        id={id}
        maxLabel="$50,000.00"
        maxValue={50_000}
        minLabel="$2,000.00"
        minValue={2000}
        value={4500}
      />
      <Text as="p" color="colorTextWeak" id={helpId} marginTop="space20">
        Pay the remaining balance by the end of the billing period.
      </Text>
    </Box>
  );
}
