import { createRef } from "react";
import { Button, type ButtonProps } from "@insert-ui/react";

const buttonRef = createRef<HTMLButtonElement>();

const anchorRef = createRef<HTMLAnchorElement>();

const action = { children: "Save" } satisfies ButtonProps;

const link = { as: "a", children: "Home", href: "/" } satisfies ButtonProps;

declare const variant: NonNullable<ButtonProps["variant"]>;

void (<Button {...action} onClick={(event) => event.currentTarget.form} ref={buttonRef} />);

void (
  <Button as="a" href="/" onClick={(event) => event.currentTarget.href} ref={anchorRef}>
    Home
  </Button>
);

void (<Button {...action} variant={variant} />);

// @ts-expect-error Only a link has a URL.
void (<Button {...action} href="/" />);

// @ts-expect-error A link cannot be disabled.
void (<Button {...link} disabled />);

// @ts-expect-error A link cannot be busy.
void (<Button {...link} loading />);

// @ts-expect-error The "link" variant is for actions.
void (<Button {...link} variant="link" />);

// @ts-expect-error A link cannot receive a button ref.
void (<Button {...link} ref={buttonRef} />);

// @ts-expect-error The reset variant has no other sizes.
void (<Button {...action} size="small" variant="reset" />);

// @ts-expect-error A circle cannot use fullWidth.
void (<Button {...action} fullWidth size="circle" />);

// @ts-expect-error ToggleButton owns the pressed state.
void (<Button {...action} pressed />);

// @ts-expect-error Padding only accepts spacing tokens.
void (<Button {...action} paddingX="12px" />);
