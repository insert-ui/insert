import { Box, Input, Label, Stack, Text, TimePicker, formatReturnTime } from "@insert-ui/react";
import { useId, useState } from "react";

function formatTime(time: string, pattern: string) {
  if (!time || !pattern) {
    return "";
  }

  try {
    return formatReturnTime(time, pattern);
  } catch (error) {
    if (error instanceof RangeError) {
      return "Enter a valid date-fns format.";
    }

    throw error;
  }
}

export default function TimeFormatting() {
  const id = useId();
  const [pattern, setPattern] = useState("HH:mm");
  const [time, setTime] = useState("");

  return (
    <Stack gap="space60" orientation="vertical">
      <Box>
        <Label htmlFor={id + "-pattern"}>Return time format</Label>
        <Input
          id={id + "-pattern"}
          list={id + "-formats"}
          onChange={(event) => setPattern(event.currentTarget.value)}
          value={pattern}
        />
        <datalist id={id + "-formats"}>
          <option value="hh:mm aa" />
          <option value="hh:mm a" />
          <option value="HH:mm" />
        </datalist>
      </Box>
      <Box>
        <Label htmlFor={id}>What time were you born?</Label>
        <TimePicker
          aria-describedby={id + "-help"}
          id={id}
          onChange={(event) => setTime(event.currentTarget.value)}
        />
        <Text as="p" color="colorTextWeak" id={id + "-help"} marginTop="space20">
          Select a time above.
        </Text>
      </Box>
      <output htmlFor={id + " " + id + "-pattern"}>
        Return value: {formatTime(time, pattern)}
      </output>
    </Stack>
  );
}
