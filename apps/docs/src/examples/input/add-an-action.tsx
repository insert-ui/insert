import { Box, Button, Icon, Input, Label, RequiredDot, Text } from "@insert-ui/react";
import IconInfoCircle from "@tabler/icons-react/icons/IconInfoCircle";
import { useId, useState } from "react";

export default function AddAnAction() {
  const id = useId();
  const [open, setOpen] = useState(false);

  return (
    <Box backgroundColor="colorBackgroundBody" padding="space50">
      <Text as="p" marginBottom="space40">
        <RequiredDot decorative display="inline-flex" /> Required field
      </Text>
      <Label htmlFor={id} required>
        Message title
      </Label>
      <Input
        aria-describedby={id + "-help"}
        id={id}
        insertAfter={
          <Button
            aria-controls={id + "-info"}
            aria-expanded={open}
            onPress={() => setOpen(!open)}
            type="button"
            variant="link"
          >
            <Icon icon={IconInfoCircle} size="sizeIcon20" title="Get more info" />
          </Button>
        }
        name="display_name"
        placeholder="Ahoy, World"
        required
        type="text"
      />
      <Text as="p" color="colorTextWeak" id={id + "-help"} marginTop="space20">
        Enter a short title for your message.
      </Text>
      <Text as="p" hidden={!open} id={id + "-info"}>
        Recipients see the title before they open the message.
      </Text>
    </Box>
  );
}
