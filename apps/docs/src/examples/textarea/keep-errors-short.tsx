import { Box, HelpText, Label, Text, TextArea } from "@insert-ui/react";
import { useId } from "react";

export default function Example() {
  const id = useId();

  return (
    <Box backgroundColor="colorBackgroundBody" display="grid" gap="space40" padding="space50">
      <Box>
        <Text as="p" fontWeight="fontWeightBold">
          Do
        </Text>
        <Label htmlFor={id} required>
          Header
        </Label>
        <TextArea aria-describedby={id + "-help"} hasError id={id} name="header" required />
        <HelpText id={id + "-help"} variant="error">
          This is a required field. Enter some text.
        </HelpText>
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
        <HelpText id={id + "-other-help"} variant="error">
          This field is needed to submit your document. If you do not enter any text, your
          submission will fail. Please enter some text into the field. This will make the field
          valid.
        </HelpText>
      </Box>
    </Box>
  );
}
