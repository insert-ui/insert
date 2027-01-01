import { Box, Label, Text, TextArea } from "@insert-ui/react";
import { useId } from "react";

export default function Example() {
  const id = useId();

  return (
    <Box display="grid" gap="space40">
      <Box>
        <Text as="p" fontWeight="fontWeightBold">
          Do
        </Text>
        <Label disabled htmlFor={id}>
          Legal use only
        </Label>
        <TextArea disabled id={id} name="legal" />
      </Box>
      <Box>
        <Text as="p" fontWeight="fontWeightBold">
          Don’t
        </Text>
        <Label disabled htmlFor={id + "-other"}>
          Company information
        </Label>
        <TextArea
          disabled
          id={id + "-other"}
          name="company"
          value="Twilio powers the future of business communications."
        />
      </Box>
    </Box>
  );
}
