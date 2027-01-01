import { Box, Label, Text, TextArea, Icon } from "@insert-ui/react";
import IconAlertCircle from "@tabler/icons-react/icons/IconAlertCircle";
import { useId } from "react";

export default function Example() {
  const id = useId();

  return (
    <Box display="grid" gap="space40">
      <Box>
        <Text as="p" fontWeight="fontWeightBold">
          Do
        </Text>
        <Label htmlFor={id} required>
          Header
        </Label>
        <TextArea aria-describedby={id + "-help"} hasError id={id} name="header" required />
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
          This is a required field. Enter some text.
        </Text>
      </Box>
      <Box>
        <Text as="p" fontWeight="fontWeightBold">
          Don’t
        </Text>
        <Label htmlFor={id + "-other"} required>
          Phone number
        </Label>
        <TextArea
          aria-describedby={id + "-other-help"}
          hasError
          id={id + "-other"}
          name="phone"
          required
        />
        <Text
          alignItems="center"
          as="p"
          color="colorTextErrorStronger"
          display="flex"
          gap="space20"
          id={id + "-other-help"}
          marginTop="space20"
        >
          <Icon decorative icon={IconAlertCircle} size="sizeIcon20" />
          This field is needed to submit your document. If you do not enter any text, your
          submission will fail. Please enter some text into the field. This will make the field
          valid.
        </Text>
      </Box>
    </Box>
  );
}
