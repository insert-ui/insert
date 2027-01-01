import { Box, Label, Text, TextArea, Icon } from "@insert-ui/react";
import IconAlertCircle from "@tabler/icons-react/icons/IconAlertCircle";
import { useId } from "react";

export default function Example() {
  const id = useId();

  return (
    <Box>
      <Label htmlFor={id}>Description</Label>
      <TextArea aria-describedby={id + "-help"} hasError id={id} name="text_error" />
      <Text
        alignItems="center"
        as="p"
        color="colorTextErrorStronger"
        display="flex"
        gap="space20"
        id={id + "-help"}
        marginTop="space20"
      >
        <Icon decorative icon={IconAlertCircle} size="sizeIcon20" />
        Enter a description.
      </Text>
    </Box>
  );
}
