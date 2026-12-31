import { Box, InputBox } from "@insert-ui/react";
import { useId } from "react";

export default function HourlyRate() {
  const id = useId();

  return (
    <Box display="grid" gap="space20" gridTemplateColumns="minmax(0, 1fr)">
      <label htmlFor={id}>Hourly rate in US dollars</label>
      <InputBox insertAfter="/hr" insertBefore="$">
        <Box
          as="input"
          background="none"
          border="none"
          color="colorText"
          defaultValue="45"
          flex="1"
          fontFamily="fontFamilyText"
          fontSize="fontSize30"
          id={id}
          inputMode="decimal"
          minWidth="size0"
          name="rate"
          outline="none"
          padding="space30"
        />
      </InputBox>
    </Box>
  );
}
