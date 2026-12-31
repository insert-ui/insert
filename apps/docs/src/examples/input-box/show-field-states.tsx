import { Box, InputBox } from "@insert-ui/react";
import { useId, useState } from "react";

function DeliveryFields({ variant }: { variant: "default" | "inverse" }) {
  const id = useId();
  const [notes, setNotes] = useState("");
  const empty = notes.trim() === "";
  const inverse = variant === "inverse";

  const control = {
    background: "none",
    border: "none",
    color: inverse ? "colorTextInverse" : "colorText",
    flex: "1",
    fontFamily: "fontFamilyText",
    fontSize: "fontSize30",
    minWidth: "size0",
    outline: "none",
    padding: "space30",
  } as const;

  return (
    <Box
      aria-label={inverse ? "Inverse fields" : "Default fields"}
      backgroundColor={inverse ? "colorBackgroundBodyInverse" : "colorBackgroundBody"}
      color={inverse ? "colorTextInverse" : "colorText"}
      display="grid"
      gap="space20"
      gridTemplateColumns="minmax(0, 1fr)"
      padding="space50"
      role="group"
    >
      <InputBox display="none" type="hidden" variant={variant}>
        <input name="reference" type="hidden" value="123" />
      </InputBox>
      <label htmlFor={id + "-account"}>Account ID (read-only)</label>
      <InputBox readOnly variant={variant}>
        <Box
          as="input"
          {...control}
          defaultValue="AC123"
          id={id + "-account"}
          name="account"
          readOnly
        />
      </InputBox>
      <label htmlFor={id + "-pickup"}>Pickup location (unavailable for delivery)</label>
      <InputBox disabled variant={variant}>
        <Box
          as="input"
          {...control}
          cursor="not-allowed"
          disabled
          id={id + "-pickup"}
          name="pickup"
        />
      </InputBox>
      <label htmlFor={id}>Delivery notes (required)</label>
      <InputBox hasError={empty} variant={variant}>
        <Box
          as="textarea"
          {...control}
          aria-describedby={empty ? id + "-error" : undefined}
          aria-invalid={empty}
          id={id}
          name="notes"
          onChange={(event) => setNotes(event.currentTarget.value)}
          required
          rows={2}
          value={notes}
        />
      </InputBox>
      {empty && (
        <Box color={inverse ? "colorTextInverse" : "colorTextError"} id={id + "-error"}>
          Enter a place to leave the package.
        </Box>
      )}
    </Box>
  );
}

export default function DeliveryNotes() {
  return (
    <Box display="grid" gap="space40" gridTemplateColumns="minmax(0, 1fr)">
      <DeliveryFields variant="default" />
      <DeliveryFields variant="inverse" />
    </Box>
  );
}
