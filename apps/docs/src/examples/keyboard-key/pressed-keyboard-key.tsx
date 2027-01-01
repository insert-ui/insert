import { KeyboardKey, KeyboardKeyGroup, useKeyCombination } from "@insert-ui/react";

export default function Pressed() {
  const state = useKeyCombination({
    enablePressStyles: true,
    keys: ["Shift", "s"],
    onCombinationPress: () => {},
  });

  return (
    <KeyboardKeyGroup {...state}>
      <KeyboardKey keyEvent="Shift">Shift</KeyboardKey>
      <KeyboardKey keyEvent="s">S</KeyboardKey>
    </KeyboardKeyGroup>
  );
}
