import { Box, Label, Text } from "@insert-ui/react";
import { useId } from "react";

export default function Usage() {
  const id = useId();

  return (
    <Box
      backgroundColor="colorBackgroundBody"
      display="grid"
      gridTemplateColumns="minmax(0, 1fr)"
      padding="space50"
    >
      <Label htmlFor={id} required>
        foo
      </Label>
      <Box
        aria-describedby={id + "-help"}
        as="input"
        id={id}
        minWidth="size0"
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
