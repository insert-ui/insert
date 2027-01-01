import { Anchor, Box, Button, Icon, Stack, Tooltip, useTooltipState } from "@insert-ui/react";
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
    <Tooltip text="Welcome to Insert!" visible>
      <Button>Open tooltip</Button>
    </Tooltip>
  ),
});

export const Placements = meta.story({
  render: () => (
    <Box padding="space190">
      <Stack gap="space70" justifyContent="center" orientation="horizontal">
        {(["left", "top", "bottom", "right"] as const).map((side) => (
          <Tooltip key={side} placement={side} text="Welcome to Insert!">
            <Button>{side}</Button>
          </Tooltip>
        ))}
      </Stack>
    </Box>
  ),
});

export const Edges = meta.story({
  render: () => (
    <>
      <Box left="space0" position="absolute" top="space0">
        <Tooltip text="Welcome to Insert!">
          <Button>Top left</Button>
        </Tooltip>
      </Box>
      <Box position="absolute" right="space0" top="space0">
        <Tooltip text="Welcome to Insert!">
          <Button>Top right</Button>
        </Tooltip>
      </Box>
      <Box bottom="space0" left="space0" position="absolute">
        <Tooltip placement="bottom" text="This tooltip moved above the button to stay on screen.">
          <Button>Bottom left</Button>
        </Tooltip>
      </Box>
      <Box bottom="space0" position="absolute" right="space0">
        <Tooltip text="Welcome to Insert!">
          <Button>Bottom right</Button>
        </Tooltip>
      </Box>
    </>
  ),
});

export const MultipleTriggers = meta.story({
  render: () => (
    <Stack gap="space60" orientation="horizontal">
      <Tooltip text="Welcome to Insert!">
        <Button size="icon" variant="secondary">
          <Icon icon={IconInfoCircle} title="Information" />
        </Button>
      </Tooltip>
      <Tooltip text="Read the guide.">
        <Anchor href="https://insert-ui.dev">
          <Icon icon={IconInfoCircle} title="Insert documentation" />
        </Anchor>
      </Tooltip>
      <Tooltip closeDelay={200} delay={600} text="This description has a hover delay.">
        <Button>Delayed tooltip</Button>
      </Tooltip>
    </Stack>
  ),
});

const shortcuts = [
  { eventKeyCombination: ["Command", "K"], name: "Mac" },
  { eventKeyCombination: ["Control", "K"], name: "Windows" },
];

export const Shortcuts = meta.story({
  render: () => (
    <Tooltip actionHeader="Search shortcuts" keyCombinationsActions={shortcuts} visible>
      <Button aria-keyshortcuts="Meta+K Control+K">Click to search</Button>
    </Tooltip>
  ),
});

export const Customization = meta.story({
  render: () => (
    <Stack gap="space80" orientation="horizontal">
      <Tooltip
        backgroundColor="colorBackgroundErrorWeakest"
        color="colorTextErrorStrong"
        maxWidth="size10"
        text="Try again."
        textAlign="center"
      >
        <Button variant="secondary">Retry</Button>
      </Tooltip>
      <Tooltip
        backgroundColor="colorBackgroundSuccessWeakest"
        color="colorTextSuccess"
        keyCombinationsActions={[
          { disabled: true, eventKeyCombination: ["Control", "S"], name: "Save" },
        ]}
        textAlign="left"
      >
        <Button>Saved</Button>
      </Tooltip>
    </Stack>
  ),
});

function Controlled() {
  const tooltip = useTooltipState({
    baseId: "action",
    gutter: 20,
    placement: "bottom-start",
    shouldFlip: false,
  });

  return (
    <Stack gap="space60" orientation="horizontal">
      <Tooltip state={tooltip} text="This should be visible by pressing another button.">
        <Button>Open tooltip</Button>
      </Tooltip>
      <Button onPress={tooltip.show}>Show</Button>
      <Button onPress={tooltip.hide}>Hide</Button>
    </Stack>
  );
}

export const StateHook = meta.story({ render: () => <Controlled /> });
