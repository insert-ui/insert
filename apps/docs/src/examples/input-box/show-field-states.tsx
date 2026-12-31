import { Box, InputBox } from "@insert-ui/react";
import { useId, useState } from "react";

export default function DeliveryNotes() {
  const id = useId();
  const [notes, setNotes] = useState("");
  const empty = notes.trim() === "";

  return (
    <Box display="grid" gap="space20">
      <label htmlFor={id}>Delivery notes (required)</label>
      <InputBox hasError={empty}>
        <Box
          aria-describedby={empty ? id + "-error" : undefined}
          aria-invalid={empty}
          as="textarea"
          background="none"
          border="none"
          color="colorText"
          flex="1"
          fontFamily="fontFamilyText"
          fontSize="fontSize30"
          id={id}
          name="notes"
          onChange={(event) => setNotes(event.currentTarget.value)}
          outline="none"
          padding="space30"
          required
          rows={2}
          value={notes}
        />
      </InputBox>
      {empty && (
        <Box color="colorTextError" id={id + "-error"}>
          Enter a place to leave the package.
        </Box>
      )}
    </Box>
  );
}
