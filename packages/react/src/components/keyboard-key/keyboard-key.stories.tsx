import {
  Box,
  Button,
  KeyboardKey,
  KeyboardKeyGroup,
  Stack,
  useKeyCombination,
  useKeyCombinations,
} from "@insert-ui/react";
import { useRef, useState } from "react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Keyboard Key" });

function Feedback({ variant }: { variant: "default" | "inverse" }) {
  const [count, setCount] = useState(0);

  const state = useKeyCombination({
    enablePressStyles: true,
    keys: ["Control", "b"],
    onCombinationPress: () => setCount((count) => count + 1),
  });

  return (
    <Stack gap="space40" orientation="vertical">
      <Box>
        Press{" "}
        <KeyboardKeyGroup variant={variant} {...state}>
          <KeyboardKey keyEvent="Control">Control</KeyboardKey>
          <KeyboardKey keyEvent="b">B</KeyboardKey>
        </KeyboardKeyGroup>{" "}
        to try the shortcut.
      </Box>
      <Box>
        Disabled{" "}
        <KeyboardKeyGroup variant={variant} {...state} disabled>
          <KeyboardKey keyEvent="Control">Control</KeyboardKey>
          <KeyboardKey keyEvent="b">B</KeyboardKey>
        </KeyboardKeyGroup>
      </Box>
      <output>Presses: {count}</output>
    </Stack>
  );
}

export const Default = meta.story({ render: () => <Feedback variant="default" /> });

export const Inverse = meta.story({ render: () => <Feedback variant="inverse" /> });

export const ForcePressed = meta.story({
  render: () => (
    <Stack gap="space40" orientation="horizontal">
      {(["default", "inverse"] as const).map((variant) => (
        <KeyboardKeyGroup
          activeKeys={["Control", "b"]}
          enablePressStyles
          key={variant}
          variant={variant}
        >
          <KeyboardKey keyEvent="Control">Control</KeyboardKey>
          <KeyboardKey keyEvent="b">B</KeyboardKey>
        </KeyboardKeyGroup>
      ))}
    </Stack>
  ),
});

const shortcuts = [
  ["Control", "B"],
  ["Control", "K"],
  ["Meta", "B"],
  ["Meta", "K"],
  ["Meta", "Shift", "P"],
];

function Commands() {
  const [action, setAction] = useState("");

  const { activeKeys } = useKeyCombinations({
    combinations: shortcuts.map((keys) => ({
      keys,
      onCombinationPress: () => setAction(keys.join(" ")),
    })),
  });

  return (
    <Stack gap="space40" orientation="vertical">
      {shortcuts.map((keys) => (
        <KeyboardKeyGroup activeKeys={activeKeys} enablePressStyles key={keys.join(" ")}>
          {keys.map((key) => (
            <KeyboardKey key={key} keyEvent={key}>
              {key === "Meta" ? "Command" : key}
            </KeyboardKey>
          ))}
        </KeyboardKeyGroup>
      ))}
      <output>Last shortcut: {action}</output>
    </Stack>
  );
}

export const MultipleCombinations = meta.story({ render: () => <Commands /> });

function AuthorDialog() {
  const dialog = useRef<HTMLDialogElement>(null);

  function open() {
    dialog.current?.showModal();
  }

  const state = useKeyCombination({
    enablePressStyles: true,
    keys: ["Control", "k"],
    onCombinationPress: open,
  });

  return (
    <Stack gap="space40" orientation="horizontal">
      <Button aria-keyshortcuts="Control+K" onPress={open}>
        Choose an author
      </Button>
      <KeyboardKeyGroup {...state}>
        <KeyboardKey keyEvent="Control">Control</KeyboardKey>
        <KeyboardKey keyEvent="k">K</KeyboardKey>
      </KeyboardKeyGroup>
      <dialog aria-labelledby="author" ref={dialog}>
        <h2 id="author">Choose an author</h2>
        <p>
          “If there’s a book that you want to read, but it hasn’t been written yet, then you must
          write it.” — Toni Morrison
        </p>
        <Button onPress={() => dialog.current?.close()} variant="secondary">
          Cancel
        </Button>
      </dialog>
    </Stack>
  );
}

export const TriggerModal = meta.story({ render: () => <AuthorDialog /> });

export const Customization = meta.story({
  render: () => (
    <KeyboardKeyGroup columnGap="space40">
      {["Control", "B"].map((key) => (
        <KeyboardKey
          borderRadius="borderRadius30"
          fontFamily="fontFamilyCode"
          key={key}
          padding="space30"
        >
          {key}
        </KeyboardKey>
      ))}
    </KeyboardKeyGroup>
  ),
});
