import { Box, Label, Text, TextArea } from "@insert-ui/react";
import { useId, useState } from "react";

export default function Example() {
  const id = useId();
  const [value, setValue] = useState("");

  return (
    <Box display="grid" gap="space40">
      <Box>
        <Text as="p" fontWeight="fontWeightBold">
          Do
        </Text>
        <Label htmlFor={id}>Job description (120 characters)</Label>
        <TextArea
          aria-describedby={id + "-help"}
          id={id}
          maxLength={120}
          name="job"
          onChange={(event) => setValue(event.currentTarget.value)}
          value={value}
        />
        <Text as="p" color="colorTextWeak" id={id + "-help"} marginTop="space20">
          Keep the description within 120 characters so it fits on the job card.{" "}
          {120 - value.length} characters left.
        </Text>
      </Box>
      <Box>
        <Text as="p" fontWeight="fontWeightBold">
          Don’t
        </Text>
        <Label htmlFor={id + "-other"}>State motto</Label>
        <TextArea id={id + "-other"} maxLength={120} name="motto" />
      </Box>
    </Box>
  );
}
