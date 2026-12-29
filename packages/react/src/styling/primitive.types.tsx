import { createRef, type ComponentPropsWithRef, type FC } from "react";
import { Box, Text, type BoxProps, type StyleProps } from "@insert-ui/react";
import { cva } from "@insert-ui/react/css";
import { styled } from "@insert-ui/react/jsx";

function Action({ label, ...props }: ComponentPropsWithRef<"button"> & { label: string }) {
  return (
    <button type="button" {...props}>
      {label}
    </button>
  );
}

const button = createRef<HTMLButtonElement>();

const anchor = createRef<HTMLAnchorElement>();

const styles: StyleProps = {
  _hover: { _focus: { color: "colorText" }, padding: ["space20", null, "space40"] },
  "--measure": "20ch",
  aspectRatio: "16 / 9",
  backdropFilter: "blur(4px)",
  containerType: "inline-size",
  gridTemplateColumns: ["1fr", null, "1fr 2fr"],
  top: "calc(100% - 2rem)",
};

void (<Box {...styles} ref={createRef<HTMLDivElement>()} />);

void (
  <Text as="button" onClick={(event) => event.currentTarget.focus()} ref={button} type="button" />
);

void (<Box as="a" href="/" ref={anchor} />);

void (<Text as={Action} color="colorText" label="Save" ref={button} />);

void (<Box as="input" htmlWidth={5} size="size40" />);

// @ts-expect-error Default Text is a div.
void (<Text href="/" />);

// @ts-expect-error Buttons do not have href.
void (<Box as="button" href="/" />);

// @ts-expect-error The custom component requires a label.
void (<Box as={Action} />);

// @ts-expect-error The custom component forwards a button.
void (<Text as={Action} label="Save" ref={anchor} />);

// @ts-expect-error An anchor cannot receive a button ref.
void (<Box as="a" ref={button} />);

// @ts-expect-error Padding only accepts spacing tokens.
void (<Text padding="12px" />);

// @ts-expect-error Background tokens do not set text color.
void (<Box _hover={{ color: [null, "colorBackground"] }} />);

// @ts-expect-error Palette names stay private.
void (<Text color="blue50" />);

// @ts-expect-error Token props reject unrestricted strings.
void (<Box padding={String(42)} />);

// @ts-expect-error The internal name behind size stays private.
void (<Box baseInsertSize="size40" />);

// @ts-expect-error Misspelled property.
void (<Box paddding="space20" />);

// @ts-expect-error Invalid closed CSS keyword.
void (<Text position="floating" />);

type ControlProps = { kind: "icon"; label: string } | { caption: string; kind: "text" };

function Control(props: ControlProps) {
  return <button type="button">{props.kind === "icon" ? props.label : props.caption}</button>;
}

void (<Text as={Control} kind="icon" label="Save" />);

// @ts-expect-error The selected union member requires a label.
void (<Text as={Control} kind="icon" />);

declare const maybeButton: "button" | undefined;

// @ts-expect-error The default div cannot receive a button ref.
void (<Box as={maybeButton} disabled ref={button} />);

void (
  <Box
    _hover={{ bg: "colorBackground" }}
    flexDir="column"
    mx={["spaceNegative20", "space0"]}
    p="space40"
    w="size40"
  />
);

void (<Box as="ol" start={3} />);

// @ts-expect-error A shorthand rejects raw values, as its full name does.
void (<Box p="12px" />);

// @ts-expect-error Panda's arbitrary value syntax cannot bypass the scale through a shorthand.
void (<Box _hover={{ px: "[13px]" }} />);

// @ts-expect-error Shorthand padding cannot be negative.
void (<Box pt={["space0", "spaceNegative20"]} />);

// @ts-expect-error Insert's bg takes background tokens. Panda's accepts any CSS background.
void (<Box bg="red" />);

// @ts-expect-error Text tokens do not set a background.
void (<Box bg="colorText" />);

function Badge({ size }: { size: number }) {
  return <span>{size}</span>;
}

// @ts-expect-error Panda consumes size before Badge can read it.
void (<Box as={Badge} size="size40" />);

// @ts-expect-error Panda's arbitrary value syntax cannot bypass Insert's spacing scale.
void (<Box _hover={{ padding: "[13px]" }} />);

declare function Stateful(props: {
  className?: string | ((active: boolean) => string);
}): React.JSX.Element;

void (<Box as={Stateful} className="action" />);

// @ts-expect-error Panda merges strings and drops className callbacks.
void (<Box as={Stateful} className={() => "action"} />);

void (<Box<"a" | "button"> as="a" href="/" ref={anchor} />);

// @ts-expect-error An explicit union must still match the button ref.
void (<Box<"a" | "button"> as="button" ref={anchor} />);

// @ts-expect-error A button cannot receive the anchor's attributes.
void (<Text<"a" | "button"> as="button" href="/" />);

void (<Box margin="spaceNegative40" marginX={["spaceNegative20", "space0"]} padding="space0" />);

// @ts-expect-error Padding cannot be negative.
void (<Box padding="spaceNegative40" />);

// @ts-expect-error Axis padding uses the same rule at every breakpoint.
void (<Box paddingX={["space0", "spaceNegative20"]} />);

// @ts-expect-error Nested gaps cannot be negative.
void (<Text _hover={{ rowGap: "spaceNegative20" }} />);

function Label({ unstyled }: { unstyled: boolean }) {
  return <span>{String(unstyled)}</span>;
}

// @ts-expect-error Panda consumes unstyled before Label receives its props.
void (<Box as={Label} unstyled />);

// @ts-expect-error Style props are the one way to style Box.
void (<Box css={{ color: "colorText" }} />);

// @ts-expect-error Style props are the one way to style Text.
void (<Text css={{ color: "colorText" }} />);

// SAFETY: Box accepts these props. The cast fixes the element, because styled() cannot infer it.
const Variant = styled(Box as FC<BoxProps<"button">>, cva({ variants: { size: { small: {} } } }));

void (<Variant as="button" size="small" type="button" />);

// @ts-expect-error Components built from Box follow Box.
void (<Variant as="button" css={{ color: "colorText" }} />);
