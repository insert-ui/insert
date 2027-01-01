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
        <Label htmlFor={id}>Tell us your life story</Label>
        <TextArea id={id} name="story" />
      </Box>
      <Box>
        <Text as="p" fontWeight="fontWeightBold">
          Don’t
        </Text>
        <Label htmlFor={id + "-other"}>First name</Label>
        <TextArea id={id + "-other"} name="first_name" />
      </Box>
    </Box>
  );
}
