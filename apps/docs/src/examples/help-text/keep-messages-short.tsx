import { Box, HelpText, Input, Label, Text } from "@insert-ui/react";
import { useId } from "react";

export default function KeepMessagesShort() {
  const id = useId();

  return (
    <Box display="grid" gap="space60">
      <Box>
        <Text as="p" fontWeight="fontWeightBold">
          Do
        </Text>
        <Box>
          <Label htmlFor={id}>Phone number</Label>
          <Input aria-describedby={id + "-help"} id={id} type="tel" />
          <HelpText id={id + "-help"}>Use the format (###) ###-####.</HelpText>
        </Box>
      </Box>
      <Box>
        <Text as="p" fontWeight="fontWeightBold">
          Don’t
        </Text>
        <Box>
          <Label htmlFor={id + "-other"}>Email address</Label>
          <Input aria-describedby={id + "-other-help"} id={id + "-other"} type="email" />
          <HelpText id={id + "-other-help"}>
            Go to your settings. Then click on email addresses. After that, copy and paste your
            email address in this field.
          </HelpText>
        </Box>
      </Box>
    </Box>
  );
}
