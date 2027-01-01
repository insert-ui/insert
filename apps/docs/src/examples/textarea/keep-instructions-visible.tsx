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
        <Label htmlFor={id}>Enter the correct phrase</Label>
        <TextArea aria-describedby={id + "-help"} id={id} name="phrase" />
        <Text as="p" color="colorTextWeak" id={id + "-help"} marginTop="space20">
          Type in “Paste is open source and contributions are welcome.”
        </Text>
      </Box>
      <Box>
        <Text as="p" fontWeight="fontWeightBold">
          Don’t
        </Text>
        <Label htmlFor={id + "-other"}>Enter the correct phrase</Label>
        <TextArea
          id={id + "-other"}
          name="repeat"
          placeholder="Type in: Paste is open source and contributions are welcome."
        />
      </Box>
    </Box>
  );
}
