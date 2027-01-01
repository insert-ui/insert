"use client";

import IconChevronRight from "@tabler/icons-react/icons/IconChevronRight";
import { type JSX, type ReactNode, useMemo } from "react";
import { mergeProps } from "react-aria/mergeProps";
import { mergeRefs } from "react-aria/mergeRefs";
import { useHover } from "react-aria/useHover";
import { usePress, type PressProps } from "react-aria/usePress";
import { cva } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { Heading, type asTags, type HeadingVariants } from "../heading/index.ts";
import { Icon } from "../icon/index.ts";
import { useDisclosureContext } from "./disclosure.tsx";

const chevronStyles = /* @__PURE__ */ cva({
  variants: {
    headingSize: {
      heading10: { size: "sizeIcon90" },
      heading20: { size: "sizeIcon70" },
      heading30: { size: "sizeIcon60" },
      heading40: { size: "sizeIcon40" },
      heading50: { size: "sizeIcon30" },
      heading60: { size: "sizeIcon20" },
    },
  },
});

const Chevron = /* @__PURE__ */ styled(Icon, chevronStyles);

export type DisclosureHeadingProps = Omit<
  BoxProps<"button">,
  "as" | "children" | "type" | "aria-expanded" | "aria-controls"
> & {
  as: asTags;
  children: NonNullable<ReactNode>;
  element?: string;
  focusable?: boolean;
  variant: HeadingVariants;
};

const styles = /* @__PURE__ */ cva({
  base: {
    _focus: { boxShadow: { base: "shadowFocus" } },
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    alignItems: { base: "center" },
    appearance: { base: "none" },
    borderRadius: { base: "borderRadius20" },
    borderWidth: { base: "borderWidth0" },
    color: { base: "inherit" },
    cursor: { base: "pointer" },
    display: { base: "flex" },
    fontFamily: { base: "inherit" },
    fontSize: { base: "inherit" },
    fontWeight: { base: "inherit" },
    letterSpacing: { base: "inherit" },
    lineHeight: { base: "inherit" },
    margin: { base: "space0" },
    outline: { base: "none" },
    padding: { base: "space30" },
    position: { base: "relative" },
    textAlign: { base: "left" },
    transition: { base: "background-color 100ms ease, border-color 100ms ease" },
    width: { base: "[100%]" },
    zIndex: { base: "zIndex10" },
  },
  variants: {
    contained: { true: { borderStyle: { base: "solid" }, borderWidth: { base: "borderWidth10" } } },
    joined: {
      true: {
        borderBottomLeftRadius: { base: "borderRadius0" },
        borderBottomRightRadius: { base: "borderRadius0" },
        borderBottomWidth: { base: "borderWidth0" },
      },
    },
    surface: {
      closed: {
        _hover: { backgroundColor: { base: "colorBackground" } },
        backgroundColor: { base: "colorBackgroundBody" },
      },
      disabled: {
        backgroundColor: { base: "colorBackgroundStrong" },
        color: { base: "colorTextWeaker" },
        cursor: { base: "not-allowed" },
      },
      open: {
        _hover: { backgroundColor: { base: "colorBackground" } },
        backgroundColor: { base: "colorBackgroundWeak" },
      },
    },
  },
});

const Trigger = /* @__PURE__ */ styled(Box<"button">, styles);

export function DisclosureHeading({
  as,
  children,
  disabled = false,
  element = "DISCLOSURE_HEADING",
  focusable,
  onClick,
  ref,
  variant,
  ...props
}: DisclosureHeadingProps): JSX.Element {
  const { contained, hovered, setHovered, state, trigger } = useDisclosureContext();
  const buttonRef = useMemo(() => mergeRefs(trigger, ref), [trigger, ref]);

  const { pressProps } = usePress({
    isDisabled: disabled,
    // SAFETY: The trigger is always a button. React Aria accepts any focusable element.
    onClick: disabled ? undefined : (onClick as PressProps["onClick"]),
    onPress: state.toggle,
    ref: trigger,
  });

  const { hoverProps } = useHover({ isDisabled: disabled, onHoverChange: setHovered });

  return (
    <Heading as={as} marginBottom="space0" variant={variant}>
      <Trigger
        borderColor={hovered ? "colorBorderWeak" : "colorBorderWeaker"}
        {...mergeProps(props, pressProps, hoverProps)}
        aria-controls={state.baseId}
        aria-disabled={disabled || undefined}
        aria-expanded={state.visible}
        as="button"
        contained={contained}
        data-paste-element={element}
        disabled={disabled && !focusable}
        joined={contained && state.visible}
        ref={buttonRef}
        surface={disabled ? "disabled" : state.visible ? "open" : "closed"}
        type="button"
      >
        <Chevron
          color={disabled ? "colorTextWeaker" : "colorTextIcon"}
          data-paste-element={element + "_ICON"}
          decorative
          headingSize={variant}
          icon={IconChevronRight}
          transform={state.visible ? "rotate(90deg)" : "rotate(0deg)"}
          transition="transform 170ms ease, translate 170ms ease"
          translate={hovered ? "2px" : "0"}
        />
        <Box as="span" flexGrow={1} minWidth="size0">
          {children}
        </Box>
      </Trigger>
    </Heading>
  );
}
