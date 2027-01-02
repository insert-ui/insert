import { Focusable } from "react-aria-components/Tooltip";
import {
  Anchor,
  Box,
  Button,
  Icon,
  Stack,
  Tooltip,
  TooltipTrigger,
  TooltipShortcuts,
} from "@insert-ui/react";
import IconInfoCircle from "@tabler/icons-react/icons/IconInfoCircle";
import { type ReactNode, useState } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

function ThemedPortal({ children }: { children: ReactNode }) {
  const [container, setContainer] = useState<HTMLDivElement | null>(null);

  return (
    <Box ref={setContainer}>
      {container && (
        <UNSAFE_PortalProvider getContainer={() => container}>{children}</UNSAFE_PortalProvider>
      )}
    </Box>
  );
}

const meta = preview.meta({
  decorators: [
    (Story) => (
      <ThemedPortal>
        <Story />
      </ThemedPortal>
    ),
  ],
  title: "Tooltip",
});

export const Default = meta.story({
  render: () => (
    <TooltipTrigger defaultOpen>
      <Button>Open tooltip</Button>
      <Tooltip>Welcome to Insert!</Tooltip>
    </TooltipTrigger>
  ),
});

export const Placements = meta.story({
  render: () => (
    <Box padding="space190">
      <Stack gap="space70" justifyContent="center" orientation="horizontal">
        {(["left", "top", "bottom", "right"] as const).map((side) => (
          <TooltipTrigger key={side}>
            <Button>{side}</Button>
            <Tooltip placement={side}>Welcome to Insert!</Tooltip>
          </TooltipTrigger>
        ))}
      </Stack>
    </Box>
  ),
});

export const Edges = meta.story({
  render: () => (
    <>
      <Box left="0" position="absolute" top="0">
        <TooltipTrigger>
          <Button>Top left</Button>
          <Tooltip>Welcome to Insert!</Tooltip>
        </TooltipTrigger>
      </Box>
      <Box position="absolute" right="0" top="0">
        <TooltipTrigger>
          <Button>Top right</Button>
          <Tooltip>Welcome to Insert!</Tooltip>
        </TooltipTrigger>
      </Box>
      <Box bottom="0" left="0" position="absolute">
        <TooltipTrigger>
          <Button>Bottom left</Button>
          <Tooltip placement="bottom">
            This tooltip moved above the button to stay on screen.
          </Tooltip>
        </TooltipTrigger>
      </Box>
      <Box bottom="0" position="absolute" right="0">
        <TooltipTrigger>
          <Button>Bottom right</Button>
          <Tooltip>Welcome to Insert!</Tooltip>
        </TooltipTrigger>
      </Box>
    </>
  ),
});

export const MultipleTriggers = meta.story({
  render: () => (
    <Stack gap="space60" orientation="horizontal">
      <TooltipTrigger>
        <Button size="icon" variant="secondary">
          <Icon icon={IconInfoCircle} title="Information" />
        </Button>
        <Tooltip>Welcome to Insert!</Tooltip>
      </TooltipTrigger>
      <TooltipTrigger>
        <Focusable>
          <Anchor href="https://insert-ui.dev">
            <Icon icon={IconInfoCircle} title="Insert documentation" />
          </Anchor>
        </Focusable>
        <Tooltip>Read the guide.</Tooltip>
      </TooltipTrigger>
      <TooltipTrigger closeDelay={200} delay={600}>
        <Button>Delayed tooltip</Button>
        <Tooltip>This description has a hover delay.</Tooltip>
      </TooltipTrigger>
    </Stack>
  ),
});

const shortcuts = [
  { eventKeyCombination: ["Command", "K"], name: "Mac" },
  { eventKeyCombination: ["Control", "K"], name: "Windows" },
];

export const Shortcuts = meta.story({
  render: () => (
    <TooltipTrigger defaultOpen>
      <Button aria-keyshortcuts="Meta+K Control+K">Click to search</Button>
      <Tooltip>
        <TooltipShortcuts actionHeader="Search shortcuts" keyCombinationsActions={shortcuts} />
      </Tooltip>
    </TooltipTrigger>
  ),
});

export const Customization = meta.story({
  render: () => (
    <Stack gap="space80" orientation="horizontal">
      <TooltipTrigger>
        <Button variant="secondary">Retry</Button>
        <Tooltip
          backgroundColor="colorBackgroundErrorWeakest"
          color="colorTextErrorStrong"
          maxWidth="size10"
          textAlign="center"
        >
          Try again.
        </Tooltip>
      </TooltipTrigger>
      <TooltipTrigger>
        <Button>Saved</Button>
        <Tooltip
          backgroundColor="colorBackgroundSuccessWeakest"
          color="colorTextSuccess"
          textAlign="left"
        >
          <TooltipShortcuts
            keyCombinationsActions={[
              { disabled: true, eventKeyCombination: ["Control", "S"], name: "Save" },
            ]}
          />
        </Tooltip>
      </TooltipTrigger>
    </Stack>
  ),
});

function Controlled() {
  const [isOpen, setOpen] = useState(false);

  return (
    <Stack gap="space60" orientation="horizontal">
      <TooltipTrigger isOpen={isOpen} onOpenChange={setOpen}>
        <Button>Open tooltip</Button>
        <Tooltip offset={20} placement="bottom start" shouldFlip={false}>
          This should be visible by pressing another button.
        </Tooltip>
      </TooltipTrigger>
      <Button onPress={() => setOpen(true)}>Show</Button>
      <Button onPress={() => setOpen(false)}>Hide</Button>
    </Stack>
  );
}

export const ControlledTrigger = meta.story({ render: () => <Controlled /> });
