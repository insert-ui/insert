import { Label, Option, Select } from "@insert-ui/react";
import { useId } from "react";

export default function AboutSelectExample() {
  const id = useId();

  return (
    <>
      <Label htmlFor={id}>Select an author</Label>
      <Select id={id}>
        <Option value="baldwin">James Baldwin</Option>
        <Option value="brown">adrienne maree brown</Option>
        <Option value="butler">Octavia Butler</Option>
        <Option value="coates">Ta-Nehisi Coates</Option>
        <Option value="lorde">Audre Lorde</Option>
        <Option value="nnedi">Nnedi Okorafor</Option>
      </Select>
    </>
  );
}
