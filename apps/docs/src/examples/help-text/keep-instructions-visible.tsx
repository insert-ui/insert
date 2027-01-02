import { Box, HelpText, Input, Label, Text } from "@insert-ui/react";
import { useId } from "react";

export default function KeepInstructionsVisible() {
  const id = useId();

  return (
    <Box display="grid" gap="space60">
      <Box>
        <Text as="p" fontWeight="fontWeightBold">
          Do
        </Text>
        <Box>
          <Label htmlFor={id}>Phone number</Label>
          <Input aria-describedby={id + "-help"} id={id} placeholder="(415) 888-CATS" type="tel" />
          <HelpText id={id + "-help"}>Enter a valid phone number.</HelpText>
        </Box>
      </Box>
      <Box>
        <Text as="p" fontWeight="fontWeightBold">
          Don’t
        </Text>
        <Box>
          <Label htmlFor={id + "-other"}>Phone number</Label>
          <Input id={id + "-other"} placeholder="Enter a valid phone number." type="tel" />
        </Box>
      </Box>
    </Box>
  );
}
