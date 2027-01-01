import { Box, Label } from "@insert-ui/react";
import { useId } from "react";

export default function LabelWithSelect() {
  const id = useId();

  return (
    <Box
      backgroundColor="colorBackgroundBody"
      display="grid"
      gridTemplateColumns="minmax(0, 1fr)"
      padding="space50"
    >
      <Label htmlFor={id}>Select an author</Label>
      <Box as="select" id={id} minWidth="size0">
        <option value="baldwin">James Baldwin</option>
        <option value="brown">adrienne maree brown</option>
        <option value="butler">Octavia Butler</option>
        <option value="coates">Ta-Nehisi Coates</option>
        <option value="lorde">Audre Lorde</option>
        <option value="nnedi">Nnedi Okorafor</option>
      </Box>
    </Box>
  );
}
