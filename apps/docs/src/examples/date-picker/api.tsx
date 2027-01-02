import {
  Box,
  DatePicker,
  HelpText,
  Label,
  RequiredDot,
  Text,
  formatReturnDate,
} from "@insert-ui/react";
import { useId, useState } from "react";

export default function StartDate() {
  const id = useId();
  const [result, setResult] = useState("");

  return (
    <Box>
      <Text as="p" marginBottom="space40">
        <RequiredDot decorative display="inline-flex" /> Required field
      </Text>
      <Label htmlFor={id} required>
        Start date
      </Label>
      <DatePicker
        aria-describedby={id + "-help"}
        id={id}
        name="start"
        onChange={(event) => {
          const date = event.currentTarget.value;
          setResult(date ? formatReturnDate(date, "MM/dd/yyyy") : "");
        }}
        required
      />
      <HelpText id={id + "-help"}>Select a date.</HelpText>
      <Box as="output">{result}</Box>
    </Box>
  );
}
