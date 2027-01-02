import { Box, Label, RequiredDot, Text, TimePicker, formatReturnTime } from "@insert-ui/react";
import { useId, useState } from "react";

export default function StartTime() {
  const id = useId();
  const [result, setResult] = useState("");

  return (
    <Box backgroundColor="colorBackgroundBody" padding="space50">
      <Text as="p" marginBottom="space40">
        <RequiredDot decorative display="inline-flex" /> Required field
      </Text>
      <Label htmlFor={id} required>
        Start time
      </Label>
      <TimePicker
        aria-describedby={id + "-help"}
        id={id}
        name="start"
        onChange={(event) => {
          const time = event.currentTarget.value;
          setResult(time ? formatReturnTime(time, "hh:mm aa") : "");
        }}
        required
      />
      <Text as="p" color="colorTextWeak" id={id + "-help"} marginTop="space20">
        Select a time.
      </Text>
      <output htmlFor={id}>{result}</output>
    </Box>
  );
}
