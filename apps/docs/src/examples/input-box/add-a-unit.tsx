import { Box, InputBox } from "@insert-ui/react";
import { useId } from "react";

export default function HourlyRate() {
  const id = useId();

  const field = {
    background: "none",
    border: "none",
    color: "colorText",
    flex: "1",
    fontFamily: "fontFamilyText",
    fontSize: "fontSize30",
    inputMode: "decimal",
    minWidth: "size0",
    outline: "none",
    padding: "space30",
  } as const;

  return (
    <Box display="grid" gap="space20" gridTemplateColumns="minmax(0, 1fr)">
      <label htmlFor={id}>Hourly rate in US dollars</label>
      <InputBox insertAfter="/hr" insertBefore="$">
        <Box as="input" {...field} defaultValue="45" id={id} name="rate" />
      </InputBox>
      <label htmlFor={id + "-price"}>Price in US dollars</label>
      <InputBox insertBefore="$">
        <Box as="input" {...field} defaultValue="25" id={id + "-price"} name="price" />
      </InputBox>
      <label htmlFor={id + "-weight"}>Weight in kilograms</label>
      <InputBox insertAfter="kg">
        <Box as="input" {...field} defaultValue="5" id={id + "-weight"} name="weight" />
      </InputBox>
    </Box>
  );
}
