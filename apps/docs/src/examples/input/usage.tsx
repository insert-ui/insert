import { Box, Input, Label, RequiredDot, Text } from "@insert-ui/react";
import { useId } from "react";

export default function Usage() {
  const id = useId();

  return (
    <Box backgroundColor="colorBackgroundBody" padding="space50">
      <Text as="p" marginBottom="space40">
        <RequiredDot decorative display="inline-flex" /> Required field
      </Text>
      <Label htmlFor={id} required>
        foo
      </Label>
      <Input
        aria-describedby={id + "-help"}
        id={id}
        name="foo"
        placeholder="foo"
        required
        type="text"
      />
      <Text as="p" color="colorTextWeak" id={id + "-help"} marginTop="space20">
        Enter some text.
      </Text>
    </Box>
  );
}
