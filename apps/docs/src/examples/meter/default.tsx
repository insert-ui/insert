import { Box, Meter, MeterLabel, Text } from "@insert-ui/react";
import { useId } from "react";

export default function DefaultMeter() {
  const id = useId();
  const helpId = useId();

  return (
    <Box backgroundColor="colorBackgroundBody" maxWidth="size30" padding="space50">
      <MeterLabel htmlFor={id} valueLabel="89%">
        Emails delivered
      </MeterLabel>
      <Meter aria-describedby={helpId} id={id} value={89} />
      <Text as="p" color="colorTextWeak" id={helpId} marginTop="space20">
        Showing successful deliveries of the June email campaign.
      </Text>
    </Box>
  );
}
