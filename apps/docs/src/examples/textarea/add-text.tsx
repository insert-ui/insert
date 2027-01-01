import { Box, Label, Text, TextArea } from "@insert-ui/react";
import { useId } from "react";

export default function Example() {
  const id = useId();

  return (
    <Box>
      <Label htmlFor={id} required>
        Short biography
      </Label>
      <TextArea
        id={id}
        insertBefore={
          <Text as="span" color="colorTextWeak" fontWeight="fontWeightSemibold">
            Bio
          </Text>
        }
        name="short_bio"
        required
      />
    </Box>
  );
}
