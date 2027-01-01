import { Box, Icon, Input, Label, Text } from "@insert-ui/react";
import IconAlertCircle from "@tabler/icons-react/icons/IconAlertCircle";
import { useId } from "react";

export default function ShowAnInlineError() {
  const id = useId();

  return (
    <Box backgroundColor="colorBackgroundBody" padding="space50">
      <Label htmlFor={id}>Email address</Label>
      <Input
        aria-describedby={id + "-help"}
        autoComplete="email"
        hasError
        id={id}
        name="email_address"
        placeholder="example@twilio.com"
        type="email"
      />
      <Text as="p" color="colorTextError" id={id + "-help"} marginTop="space20">
        <Icon decorative icon={IconAlertCircle} size="sizeIcon20" /> Enter a valid email. Use your
        work email address.
      </Text>
    </Box>
  );
}
