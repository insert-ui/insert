import { Box, Label, Text, TextArea, Icon, Button } from "@insert-ui/react";
import IconInfoCircle from "@tabler/icons-react/icons/IconInfoCircle";
import { useId, useState } from "react";

export default function Example() {
  const id = useId();
  const [open, setOpen] = useState(false);

  return (
    <Box>
      <Label htmlFor={id} required>
        Body copy
      </Label>
      <TextArea
        aria-describedby={id + "-help"}
        id={id}
        insertAfter={
          <Button
            aria-controls={id + "-help"}
            aria-expanded={open}
            aria-label="Get more info"
            onPress={() => setOpen(!open)}
            variant="link"
          >
            <Icon decorative icon={IconInfoCircle} size="sizeIcon20" />
          </Button>
        }
        name="body"
        placeholder="Ahoy, World"
        required
      />
      <Text as="p" color="colorTextWeak" id={id + "-help"} marginTop="space20">
        Enter text for the copy area.{open && " This text appears between the header and footer."}
      </Text>
    </Box>
  );
}
