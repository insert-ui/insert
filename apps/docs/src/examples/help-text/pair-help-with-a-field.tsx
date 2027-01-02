import { Box, HelpText, Input, Label, Text } from "@insert-ui/react";
import { useId } from "react";

export default function PairHelpWithAField() {
  const id = useId();

  return (
    <Box display="grid" gap="space60">
      <Box>
        <Text as="p" fontWeight="fontWeightBold">
          Do
        </Text>
        <Box>
          <Label htmlFor={id}>Email address</Label>
          <Input
            aria-describedby={id + "-help"}
            id={id}
            name="email_address"
            placeholder="example@twilio.com"
            type="email"
          />
          <HelpText id={id + "-help"}>Use your work email address.</HelpText>
        </Box>
      </Box>
      <Box>
        <Text as="p" fontWeight="fontWeightBold">
          Don’t
        </Text>
        <HelpText id={id + "-alone"}>For standalone copy, style Text with design tokens.</HelpText>
      </Box>
    </Box>
  );
}
