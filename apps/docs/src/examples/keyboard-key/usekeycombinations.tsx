import { Box, KeyboardKey, KeyboardKeyGroup, Stack, useKeyCombinations } from "@insert-ui/react";
import { useState } from "react";

const letters = ["B", "K", "Y"];

export default function MultipleShortcuts() {
  const [result, setResult] = useState("");
  const [disabled, setDisabled] = useState(false);
  useKeyCombinations({
    combinations: letters.map((letter) => ({
      disabled: disabled && letter === "Y",
      keys: ["Control", letter],
      onCombinationPress: () => setResult(`Control + ${letter} pressed`),
    })),
  });

  return (
    <Stack alignItems="start" gap="space20" orientation="vertical">
      {letters.map((letter) => (
        <KeyboardKeyGroup disabled={disabled && letter === "Y"} key={letter}>
          <KeyboardKey>Control</KeyboardKey>
          <KeyboardKey>{letter}</KeyboardKey>
        </KeyboardKeyGroup>
      ))}
      <Box as="label">
        <input
          checked={disabled}
          onChange={(event) => setDisabled(event.target.checked)}
          type="checkbox"
        />{" "}
        Disable Control Y
      </Box>
      <output>Combination triggered: {result}</output>
    </Stack>
  );
}
