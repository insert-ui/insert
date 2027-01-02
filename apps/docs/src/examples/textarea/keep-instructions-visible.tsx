import { Box, HelpText, Label, Text, TextArea } from "@insert-ui/react";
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
        <HelpText id={id + "-help"}>
          Type in “Paste is open source and contributions are welcome.”
        </HelpText>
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
