import { Box, Input, Label, Text } from "@insert-ui/react";
import { useId } from "react";

export default function PhoneKeypads() {
  const id = useId();

  return (
    <Box backgroundColor="colorBackgroundBody" padding="space50">
      <Text as="p" fontWeight="fontWeightBold">
        Do
      </Text>
      <Label htmlFor={id}>Phone number</Label>
      <Input id={id} type="tel" />
      <Text as="p" fontWeight="fontWeightBold" marginTop="space80">
        Don&apos;t
      </Text>
      <Label htmlFor={id + "-text"}>Phone number</Label>
      <Input id={id + "-text"} type="text" />
    </Box>
  );
}
