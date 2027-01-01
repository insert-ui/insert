import { Box, Input, Label, Text } from "@insert-ui/react";
import { useId } from "react";

export default function PersistentInstructions() {
  const id = useId();

  return (
    <Box backgroundColor="colorBackgroundBody" padding="space50">
      <Text as="p" fontWeight="fontWeightBold">
        Do
      </Text>
      <Label htmlFor={id}>Email address</Label>
      <Input aria-describedby={id + "-help"} id={id} type="email" />
      <Text as="p" color="colorTextWeak" id={id + "-help"} marginTop="space20">
        Use your work email address.
      </Text>
      <Text as="p" fontWeight="fontWeightBold" marginTop="space80">
        Don&apos;t
      </Text>
      <Label htmlFor={id + "-placeholder"}>Email address</Label>
      <Input id={id + "-placeholder"} placeholder="Use your work email address" type="email" />
    </Box>
  );
}
