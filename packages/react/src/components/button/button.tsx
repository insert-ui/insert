"use client";

import { Children, isValidElement, type JSX, type ReactNode } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { secureExternalLink } from "../anchor/external-link.ts";
import { ActionElement, AnchorElement, type PressEvents } from "./button-element.tsx";
import { Spinner } from "../spinner/index.ts";
import { ArrowIcon, ExternalLinkIcon } from "./button-icons.tsx";
import { buttonStyles } from "./button.styles.ts";

declare const process: { env: { NODE_ENV?: string } };

type AnchorVariant = "inverse" | "primary" | "secondary";

type ActionVariant =
  | AnchorVariant
  | "destructive"
  | "destructive_icon"
  | "destructive_link"
  | "destructive_secondary"
  | "inverse_link"
  | "link"
  | "primary_icon"
  | "secondary_icon";

type IconSize = "circle" | "circle_small" | "icon" | "icon_small";

type TextSize = "default" | "reset" | "rounded_small" | "small";

export type ButtonSize =
  | { fullWidth?: boolean; size?: TextSize }
  | { fullWidth?: false; size: IconSize };

type Appearance<Variant extends ActionVariant> =
  | { fullWidth?: boolean; size?: "reset"; variant?: Variant | "reset" }
  | (ButtonSize & { variant?: Variant });

type ElementProps<Element extends "a" | "button"> = Omit<
  BoxProps<Element>,
  "as" | "children" | "size" | "tabIndex"
> &
  PressEvents & {
    children: ReactNode;
    tabIndex?: 0 | -1;
  };

type ActionProps = Appearance<ActionVariant> &
  ElementProps<"button"> & {
    as?: "button";
    href?: never;
    i18nExternalLinkLabel?: never;
    /** Shows a spinner and blocks the action. The button keeps its focus, name and size. */
    loading?: boolean;
  };

type AnchorProps = Appearance<AnchorVariant> &
  ElementProps<"a"> & {
    as: "a";
    disabled?: never;
    href: string;
    /** Tells screen reader users that a text link opens an external page. */
    i18nExternalLinkLabel?: string;
    loading?: never;
  };

export type ButtonProps = ActionProps | AnchorProps;

type Variant = ActionVariant | "reset";

const StyledAction = /* @__PURE__ */ styled(Box<typeof ActionElement>, buttonStyles);

const StyledAnchor = /* @__PURE__ */ styled(Box<typeof AnchorElement>, buttonStyles);

function isString(value: ReactNode | BoxProps["display"]): value is string {
  return typeof value === "string";
}

function isIcon(child: ReactNode): boolean {
  if (!isValidElement(child)) {
    return false;
  }

  // SAFETY: React permits displayName on components but omits it from some element types.
  const { displayName } = child.type as { displayName?: string };

  return isString(displayName) && displayName.includes("Icon");
}

function inferSize(variant: Variant, children: ReactNode): "default" | "icon" | "reset" {
  if (variant === "link" || variant === "destructive_link" || variant === "reset") {
    return "reset";
  }

  return Children.count(children) === 1 && isIcon(Children.toArray(children)[0])
    ? "icon"
    : "default";
}

function checkContent({
  children,
  fullWidth,
  size,
}: {
  children: ReactNode;
  fullWidth: boolean;
  size: IconSize | TextSize;
}): void {
  if (children === null || children === undefined) {
    throw new Error("Button needs children.");
  }

  if (fullWidth && (size.startsWith("icon") || size.startsWith("circle"))) {
    throw new Error("Button cannot use fullWidth with an icon or circle size.");
  }
}

function ButtonContent({
  children,
  isHidden = false,
  variant,
}: {
  children: ReactNode;
  isHidden?: boolean;
  variant: Variant;
}): JSX.Element {
  const hasNoFrame = variant.endsWith("link") || variant === "reset";

  return (
    <Box
      alignItems="center"
      as="span"
      columnGap="space20"
      display="flex"
      justifyContent={hasNoFrame ? undefined : "center"}
      opacity={isHidden ? 0 : 1}
      textDecoration="inherit"
    >
      {children}
    </Box>
  );
}

function getState(disabled: boolean, loading: boolean): "default" | "disabled" | "loading" {
  if (disabled) {
    return "disabled";
  }

  return loading ? "loading" : "default";
}

export function ActionButton({
  children,
  disabled = false,
  fullWidth = false,
  isToggle = false,
  loading = false,
  variant = "primary",
  size = inferSize(variant, children),
  ...props
}: ActionProps & { isToggle?: boolean }): JSX.Element {
  const state = getState(disabled, loading);
  const toggleState = loading ? "toggleLoading" : "toggle";

  if (process.env.NODE_ENV !== "production") {
    checkContent({ children, fullWidth, size });
  }

  return (
    <StyledAction
      {...props}
      aria-busy={state === "loading" ? true : (props["aria-busy"] ?? false)}
      as={ActionElement}
      disabled={state === "disabled"}
      fullWidth={fullWidth}
      isPending={state === "loading"}
      size={size}
      state={isToggle && !disabled ? toggleState : state}
      variant={variant}
    >
      <ButtonContent isHidden={state === "loading"} variant={variant}>
        {children}
      </ButtonContent>
      {state === "loading" && (
        <Box
          alignItems="center"
          as="span"
          display="flex"
          inset="0"
          justifyContent="center"
          lineHeight="lineHeight30"
          position="absolute"
        >
          <Spinner decorative delay={0} />
        </Box>
      )}
    </StyledAction>
  );
}

function AnchorButton({
  children,
  fullWidth = false,
  href,
  i18nExternalLinkLabel,
  variant = "primary",
  size = inferSize(variant, children),
  ...props
}: AnchorProps): JSX.Element {
  const external = secureExternalLink(href);
  const hasLinkIcon = isString(children) && variant !== "reset";

  if (process.env.NODE_ENV !== "production") {
    checkContent({ children, fullWidth, size });

    if (!href) {
      throw new Error('Button with as="a" needs an href.');
    }

    if (hasLinkIcon && external && !i18nExternalLinkLabel) {
      throw new Error("Button needs i18nExternalLinkLabel for a text link to an external page.");
    }
  }

  return (
    <StyledAnchor
      aria-busy={false}
      {...external}
      {...props}
      as={AnchorElement}
      fullWidth={fullWidth}
      href={href}
      size={size}
      state="default"
      variant={variant}
    >
      {({ isHovered }) => (
        <ButtonContent variant={variant}>
          {children}
          {hasLinkIcon &&
            (external ? (
              <ExternalLinkIcon label={i18nExternalLinkLabel} />
            ) : (
              <ArrowIcon isMoved={isHovered} />
            ))}
        </ButtonContent>
      )}
    </StyledAnchor>
  );
}

const breakpoints = ["base", "sm", "md", "lg"] as const;

// Panda sorts display values by name when two keys produce the same media query.
function sameRange(first: BoxProps["display"], second: BoxProps["display"]) {
  return isString(first) && isString(second) && first > second ? first : (second ?? first);
}

function visibleAt(display: BoxProps["display"] | string): string | undefined {
  if (!display || isString(display)) {
    return display === "none" ? undefined : "base sm md lg";
  }

  const rules = Array.isArray(display) ? {} : display;

  const [base, sm, md, lg] = Array.isArray(display)
    ? display
    : [rules.base, rules.sm, rules.md, rules.lg];

  const belowLg = rules.lgDown ?? base;
  const belowMd = rules.mdDown ?? belowLg;

  const ranges = [
    rules.smDown ?? belowMd,
    rules.smToLg ?? sameRange(rules.smOnly, rules.smToMd) ?? sm ?? belowMd,
    sameRange(rules.mdOnly, rules.mdToLg) ?? md ?? rules.smToLg ?? sm ?? belowLg,
    sameRange(rules.lgOnly, lg ?? undefined) ?? md ?? sm ?? base,
  ];

  return breakpoints.filter((_, index) => ranges[index] !== "none").join(" ");
}

export function Button(props: ButtonProps): JSX.Element {
  const display = props.style?.display || props.display;
  const marker = visibleAt(display);

  return props.as === "a" ? (
    <AnchorButton {...props} data-insert-button={marker} />
  ) : (
    <ActionButton {...props} data-insert-button={marker} />
  );
}
