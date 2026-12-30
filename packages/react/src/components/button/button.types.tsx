import { createRef } from "react";
import { Button, type ButtonProps } from "@insert-ui/react";

const button = createRef<HTMLButtonElement>();

const anchor = createRef<HTMLAnchorElement>();

void (
  <Button
    data-id="save"
    form="settings"
    formAction="/save"
    name="intent"
    onClick={(event) => event.currentTarget.form?.requestSubmit()}
    onPress={(event) => event.pointerType}
    ref={button}
    type="submit"
    value="save"
  >
    Save
  </Button>
);

void (
  <Button
    as="a"
    download
    href="/report"
    hrefLang="en"
    onClick={(event) => event.currentTarget.href}
    ref={anchor}
    variant="secondary"
  >
    Report
  </Button>
);

void (
  <Button
    _hover={{ backgroundColor: "colorBackgroundPrimaryStrong" }}
    className="save"
    marginTop={["space20", null, "space40"]}
    style={{ order: 1 }}
  >
    Save
  </Button>
);

void (
  <Button disabled fullWidth loading size="small" tabIndex={-1} variant="destructive_secondary">
    Delete
  </Button>
);

void (
  <Button size="reset" variant="reset">
    Save
  </Button>
);

declare const isCompact: boolean;

void (
  <Button
    fullWidth={isCompact}
    loading={isCompact}
    size={isCompact ? "small" : "default"}
    variant={isCompact ? "secondary" : "primary"}
  >
    Save
  </Button>
);

void (
  <Button as="a" href="https://example.com" i18nExternalLinkLabel="(opens in a new tab)">
    Example
  </Button>
);

const shared: ButtonProps = { as: "a", children: "Home", href: "/" };

void (<Button {...shared} />);

// @ts-expect-error A button needs content.
void (<Button />);

// @ts-expect-error A link needs a URL.
void (<Button as="a">Home</Button>);

// @ts-expect-error Only a link has a URL.
void (<Button href="/">Home</Button>);

void (
  (
    // @ts-expect-error A link cannot be disabled.
    <Button as="a" disabled href="/">
      Home
    </Button>
  )
);

void (
  (
    // @ts-expect-error A link cannot be busy.
    <Button as="a" href="/" loading>
      Home
    </Button>
  )
);

void (
  (
    // @ts-expect-error A link that looks like a text link is an Anchor.
    <Button as="a" href="/" variant="link">
      Home
    </Button>
  )
);

void (
  (
    // @ts-expect-error A link cannot be destructive.
    <Button as="a" href="/" variant="destructive">
      Home
    </Button>
  )
);

void (
  (
    // @ts-expect-error A link has no form attributes.
    <Button as="a" href="/" name="intent">
      Home
    </Button>
  )
);

void (
  (
    // @ts-expect-error A link cannot receive a button ref.
    <Button as="a" href="/" ref={button}>
      Home
    </Button>
  )
);

// @ts-expect-error A button cannot receive an anchor ref.
void (<Button ref={anchor}>Save</Button>);

// @ts-expect-error Button renders a button or a link.
void (<Button as="div">Save</Button>);

void (
  (
    // @ts-expect-error The reset variant has no other sizes.
    <Button size="small" variant="reset">
      Save
    </Button>
  )
);

void (
  (
    // @ts-expect-error An icon button keeps its shape.
    <Button fullWidth size="circle">
      Save
    </Button>
  )
);

// @ts-expect-error A higher tab index changes the page's focus order.
void (<Button tabIndex={1}>Save</Button>);

void (
  <Button popoverTarget="menu" popoverTargetAction="show">
    Menu
  </Button>
);

declare const variant: NonNullable<ButtonProps["variant"]>;

void (<Button variant={variant}>Continue</Button>);

// @ts-expect-error Insert uses the HTML name, disabled.
void (<Button isDisabled>Save</Button>);

// @ts-expect-error Insert uses loading.
void (<Button isPending>Save</Button>);

// @ts-expect-error ToggleButton owns the pressed state.
void (<Button pressed>Bold</Button>);

// @ts-expect-error Style props are the one way to style Button.
void (<Button css={{ color: "colorText" }}>Save</Button>);

// @ts-expect-error Padding only accepts spacing tokens.
void (<Button paddingX="12px">Save</Button>);

// @ts-expect-error A link label is for links.
void (<Button i18nExternalLinkLabel="(opens in a new tab)">Save</Button>);
