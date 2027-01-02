import { Box, Input, Label, Text } from "@insert-ui/react";
import { useId } from "react";

export default function UnavailableFields() {
  const id = useId();

  return (
    <Box backgroundColor="colorBackgroundBody" padding="space50">
      <Text as="p" fontWeight="fontWeightBold">
        Do
      </Text>
      <Label disabled htmlFor={id}>
        Name
      </Label>
      <Input disabled id={id} />
      <Text as="p" fontWeight="fontWeightBold" marginTop="space80">
        Don&apos;t
      </Text>
      <Label disabled htmlFor={id + "-company"}>
        Company
      </Label>
      <Input disabled id={id + "-company"} value="Twilio" />
    </Box>
  );
}
