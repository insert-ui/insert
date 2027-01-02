import { Box, Button, ButtonGroup } from "@insert-ui/react";
import { useId, useState } from "react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Button Group" });

const choices = ["Yes", "No", "Maybe"].map((label) => (
  <Button key={label} variant="secondary">
    {label}
  </Button>
));

export const Separated = meta.story({
  render: () => <ButtonGroup aria-label="Response">{choices}</ButtonGroup>,
});

export const Attached = meta.story({
  render: () => (
    <ButtonGroup aria-label="Response" attached>
      {choices}
    </ButtonGroup>
  ),
});

export const TwoButtons = meta.story({
  render: () => (
    <ButtonGroup aria-label="Response" attached>
      {choices.slice(0, 2)}
    </ButtonGroup>
  ),
});

export const ManyButtons = meta.story({
  render: () => (
    <Box
      display="flex"
      flexDirection="column"
      gap="space60"
      maxWidth="size60"
      overflowX="auto"
      padding="space30"
    >
      {[true, false].map((attached) => (
        <ButtonGroup
          aria-label={attached ? "Attached letters" : "Separate letters"}
          attached={attached}
          key={String(attached)}
        >
          {[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((letter) => (
            <Button key={letter} variant="secondary">
              {letter}
            </Button>
          ))}
        </ButtonGroup>
      ))}
    </Box>
  ),
});

export const Justification = meta.story({
  render: () => (
    <Box display="flex" flexDirection="column" gap="space60" maxWidth="size40">
      {(["flex-start", "center", "flex-end", "space-between"] as const).map((position) => (
        <ButtonGroup aria-label={position} justifyContent={position} key={position}>
          {choices}
        </ButtonGroup>
      ))}
    </Box>
  ),
});

function PopoverChoices() {
  const id = useId();

  return (
    <>
      <ButtonGroup aria-label="Response" attached>
        {["Yes", "No", "Maybe"].map((label) => (
          <Button key={label} popoverTarget={id} variant="secondary">
            {label}
          </Button>
        ))}
      </ButtonGroup>
      <Box
        backgroundColor="colorBackgroundBody"
        color="colorText"
        id={id}
        padding="space40"
        popover="auto"
      >
        An excellent choice indeed!
      </Box>
    </>
  );
}

export const PopoverButtons = meta.story({ render: () => <PopoverChoices /> });

function Toggle({
  children,
  disabled,
  initial = false,
}: {
  children: string;
  disabled?: boolean;
  initial?: boolean;
}) {
  const [pressed, setPressed] = useState(initial);

  return (
    <Button
      aria-pressed={pressed}
      disabled={disabled}
      onPress={() => setPressed(!pressed)}
      textDecoration={pressed ? "underline" : "none"}
      variant="secondary"
    >
      {children}
    </Button>
  );
}

export const ToggleButtons = meta.story({
  render: () => (
    <ButtonGroup aria-label="Text formatting" attached>
      <Toggle>Bold</Toggle>
      <Toggle>Italic</Toggle>
      <Toggle initial>Underline</Toggle>
      <Toggle disabled>Disabled bold</Toggle>
      <Toggle>Strike</Toggle>
      <Toggle disabled initial>
        Disabled italic
      </Toggle>
    </ButtonGroup>
  ),
});

export const RightToLeft = meta.story({
  render: () => (
    <ButtonGroup aria-label="File actions" attached dir="rtl">
      <Button>Save</Button>
      <Button loading variant="secondary">
        Export
      </Button>
      <Button disabled variant="secondary">
        Edit
      </Button>
      <Button variant="destructive">Delete</Button>
    </ButtonGroup>
  ),
});

export const Customized = meta.story({
  render: () => (
    <ButtonGroup
      aria-label="Response"
      attached
      backgroundColor="colorBackgroundPrimaryWeakest"
      borderRadius="borderRadius30"
      padding={["space40", "space60"]}
    >
      {choices}
    </ButtonGroup>
  ),
});

export const MixedActions = meta.story({
  render: () => (
    <ButtonGroup aria-label="File actions" attached>
      <Button variant="secondary">Save</Button>
      <Button
        _focus={{ zIndex: "zIndex40" }}
        as="a"
        borderStartStartRadius="borderRadius40"
        href="#history"
        variant="secondary"
      >
        History
      </Button>
      <Button variant="secondary">Share</Button>
    </ButtonGroup>
  ),
});

export const Responsive = meta.story({
  render: () => (
    <ButtonGroup aria-label="File actions" attached>
      <Button
        as="a"
        display={{ base: "none", md: "inline-block" }}
        href="#files"
        variant="secondary"
      >
        Files
      </Button>
      <Button variant="secondary">Save</Button>
      <Button as="a" href="#history" variant="secondary">
        History
      </Button>
      <Button display={["inline-block", null, "none", "inline-block"]} variant="secondary">
        Share
      </Button>
    </ButtonGroup>
  ),
});

export const DisplayRanges = meta.story({
  render: () => (
    <ButtonGroup aria-label="File actions" attached>
      <Button display={{ smDown: "none" }} variant="secondary">
        Add
      </Button>
      <Button variant="secondary">Save</Button>
      <Button
        as="a"
        display={{ base: "none", smOnly: "inline-block" }}
        href="#history"
        variant="secondary"
      >
        History
      </Button>
    </ButtonGroup>
  ),
});
