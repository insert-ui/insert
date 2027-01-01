import { Box, Meter, MeterFill, MeterLabel, Text } from "@insert-ui/react";
import { useId } from "react";

export default function StyleTheFill() {
  const id = useId();

  return (
    <Box backgroundColor="colorBackgroundBody" padding="space50">
      <MeterLabel
        htmlFor={id}
        valueLabel={
          <Text as="span" color="colorTextLinkStrong" fontWeight="fontWeightBold">
            33%
          </Text>
        }
      >
        Storage used
      </MeterLabel>
      <Meter id={id} value={33}>
        <MeterFill
          _hover={{ backgroundColor: "colorBackgroundPrimaryStrongest" }}
          backgroundColor={["colorBackgroundPrimaryStronger", "colorBackgroundPrimaryStrong"]}
        />
      </Meter>
    </Box>
  );
}
