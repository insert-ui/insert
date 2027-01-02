import { Box, DatePicker, Label } from "@insert-ui/react";
import { useId } from "react";

export default function CompositionNotes() {
  const id = useId();

  return (
    <Box backgroundColor="colorBackgroundBody" padding="space50">
      <Label htmlFor={id}>When does this year&apos;s LGBTQ+ Pride month begin in the US?</Label>
      <DatePicker id={id} />
    </Box>
  );
}
