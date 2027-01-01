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
        <Label htmlFor={id}>Footer text</Label>
        <TextArea id={id} name="footer" />
      </Box>
      <Box>
        <Text as="p" fontWeight="fontWeightBold">
          Don’t
        </Text>
        <TextArea
          aria-label="Footer text"
          insertBefore={
            <Text as="span" fontWeight="fontWeightSemibold">
              Footer text
            </Text>
          }
          name="other_footer"
        />
      </Box>
    </Box>
  );
}
