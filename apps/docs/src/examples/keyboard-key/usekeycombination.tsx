import { Box, KeyboardKey, KeyboardKeyGroup, useKeyCombination } from "@insert-ui/react";
import { useState } from "react";

export default function SingleShortcut() {
  const [result, setResult] = useState("");

  const state = useKeyCombination({
    enablePressStyles: true,
    keys: ["Shift", "q"],
    onCombinationPress: () => setResult("Shift + Q pressed"),
  });

  return (
    <Box>
      <KeyboardKeyGroup {...state}>
        <KeyboardKey keyEvent="Shift">Shift</KeyboardKey>
        <KeyboardKey keyEvent="q">Q</KeyboardKey>
      </KeyboardKeyGroup>
      <Box as="output" display="block">
        Combination triggered: {result}
      </Box>
    </Box>
  );
}
