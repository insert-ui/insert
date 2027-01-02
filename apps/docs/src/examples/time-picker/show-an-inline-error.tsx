import { Box, Icon, Label, Text, TimePicker } from "@insert-ui/react";
import IconAlertCircle from "@tabler/icons-react/icons/IconAlertCircle";
import { useId } from "react";

export default function ShowAnInlineError() {
  const id = useId();

  return (
    <Box backgroundColor="colorBackgroundBody" padding="space50">
      <Label htmlFor={id}>When does your workday start?</Label>
      <TimePicker aria-describedby={id + "-help"} hasError id={id} />
      <Text as="p" color="colorTextError" id={id + "-help"} marginTop="space20">
        <Icon decorative icon={IconAlertCircle} size="sizeIcon20" /> Select a time. Use your local
        time.
      </Text>
    </Box>
  );
}
