import { createRef, type ComponentPropsWithRef } from "react";
import { Box, Text, type StyleProps } from "../src/index.ts";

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

void (<Box as="input" nativeProps={{ size: 5 }} size="size40" />);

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

// @ts-expect-error Misspelled property.
void (<Box paddding="space20" />);

// @ts-expect-error Invalid closed CSS keyword.
void (<Text position="floating" />);

function Sized({ size }: { size: number }) {
  return <input size={size} />;
}

void (<Box as={Sized} nativeProps={{ size: 4 }} />);

// @ts-expect-error A required target prop must survive a name collision.
void (<Text as={Sized} size="size40" />);
