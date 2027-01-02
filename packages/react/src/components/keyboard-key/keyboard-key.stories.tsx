import {
  Box,
  Button,
  KeyboardKey,
  KeyboardKeyGroup,
  Modal,
  ModalHeader,
  ModalHeading,
  ModalBody,
  ModalFooter,
  ModalFooterActions,
  Paragraph,
  Stack,
  useKeyCombination,
  useKeyCombinations,
} from "@insert-ui/react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import { useId, useRef, useState } from "react";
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
  const container = useRef<HTMLDivElement>(null);
  const [isOpen, setOpen] = useState(false);
  const id = useId();

  function open() {
    setOpen(true);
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
      <Box ref={container}>
        <UNSAFE_PortalProvider getContainer={() => container.current}>
          <Modal aria-labelledby={id} isOpen={isOpen} onDismiss={() => setOpen(false)}>
            <ModalHeader i18nDismissLabel="Close modal">
              <ModalHeading id={id}>Choose an author</ModalHeading>
            </ModalHeader>
            <ModalBody>
              <Paragraph>
                “If there’s a book that you want to read, but it hasn’t been written yet, then you
                must write it.” — Toni Morrison
              </Paragraph>
            </ModalBody>
            <ModalFooter>
              <ModalFooterActions>
                <Button onPress={() => setOpen(false)} variant="secondary">
                  Cancel
                </Button>
              </ModalFooterActions>
            </ModalFooter>
          </Modal>
        </UNSAFE_PortalProvider>
      </Box>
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
