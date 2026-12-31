import { Box, Button } from "@insert-ui/react";
import { useState } from "react";

const styles = [
  { size: "default", variant: "primary" },
  { size: "default", variant: "secondary" },
  { size: "default", variant: "destructive" },
  { size: "default", variant: "destructive_secondary" },
  { size: "small", variant: "primary" },
  { size: "small", variant: "secondary" },
  { size: "small", variant: "destructive" },
  { size: "small", variant: "destructive_secondary" },
  { size: "reset", variant: "link" },
  { size: "reset", variant: "destructive_link" },
  { size: "reset", variant: "reset" },
] as const;

export default function SubmitForm() {
  const [index, setIndex] = useState(0);
  const [disabled, setDisabled] = useState(false);
  const [status, setStatus] = useState("Ready");
  const loading = status === "Submitting…";
  const style = styles[index] ?? styles[0];

  return (
    <Box
      as="form"
      display="grid"
      gap="space40"
      onSubmit={(event) => {
        event.preventDefault();
        setStatus("Submitting…");
        setTimeout(() => setStatus("Submitted"), 1500);
      }}
    >
      <Box as="label" display="grid" gap="space20">
        Variant and size
        <Box
          as="select"
          disabled={loading}
          minWidth="size0"
          onChange={(event) => setIndex(event.currentTarget.selectedIndex)}
        >
          {styles.map(({ size, variant }) => (
            <option key={variant + size}>
              {variant} · {size}
            </option>
          ))}
        </Box>
      </Box>
      <Box alignItems="center" as="label" display="flex" gap="space20">
        <input
          checked={disabled}
          disabled={loading}
          onChange={(event) => setDisabled(event.currentTarget.checked)}
          type="checkbox"
        />
        Disable submission
      </Box>
      <Button {...style} disabled={disabled} justifySelf="start" loading={loading} type="submit">
        Submit
      </Button>
      <output>{disabled ? "Submission disabled" : status}</output>
    </Box>
  );
}
