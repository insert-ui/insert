"use client";

import IconChevronRight from "@tabler/icons-react/icons/IconChevronRight";
import { type JSX, type ReactNode, useContext } from "react";
import type { ButtonRenderProps } from "react-aria-components/Button";
import { composeRenderProps } from "react-aria-components/composeRenderProps";
import { DisclosureStateContext } from "react-aria-components/Disclosure";
import { TriggerButton, type TriggerProps } from "./disclosure-trigger.tsx";
import { cva } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box } from "../box/index.ts";
import { Heading, type asTags, type HeadingVariants } from "../heading/index.ts";
import { Icon } from "../icon/index.ts";
import { DisclosureAppearance } from "./disclosure.tsx";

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

export type DisclosureHeadingProps = Omit<TriggerProps, "children"> & {
  as: asTags;
  children: NonNullable<TriggerProps["children"]>;
  variant: HeadingVariants;
};

const styles = /* @__PURE__ */ cva({
  base: {
    _disabled: {
      backgroundColor: { base: "colorBackgroundStrong" },
      color: { base: "colorTextWeaker" },
      cursor: { base: "not-allowed" },
    },
    _focus: { boxShadow: { base: "shadowFocus" } },
    '&[hidden]:not([hidden="until-found" i])': { display: "none!" },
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
      open: {
        _hover: { backgroundColor: { base: "colorBackground" } },
        backgroundColor: { base: "colorBackgroundWeak" },
      },
    },
  },
});

const Trigger = /* @__PURE__ */ styled(Box<typeof TriggerButton>, styles);

export function DisclosureHeading({
  as,
  children,
  className,
  element = "DISCLOSURE_HEADING",
  onHoverChange,
  variant,
  ...props
}: DisclosureHeadingProps): JSX.Element {
  const { contained, hovered, setHovered } = useContext(DisclosureAppearance);
  const expanded = useContext(DisclosureStateContext)?.isExpanded;

  return (
    <Heading as={as} marginBottom="space0" variant={variant}>
      <Trigger
        borderColor={hovered ? "colorBorderWeak" : "colorBorderWeaker"}
        {...props}
        as={TriggerButton}
        buttonClassName={className}
        contained={contained}
        data-paste-element={element}
        joined={contained && expanded}
        onHoverChange={(value) => {
          setHovered(value);
          onHoverChange?.(value);
        }}
        surface={expanded ? "open" : "closed"}
      >
        {composeRenderProps<
          ReactNode,
          ButtonRenderProps & { defaultChildren: ReactNode },
          ReactNode
        >(children, (content, button) => (
          <>
            <Chevron
              color={button.isDisabled ? "colorTextWeaker" : "colorTextIcon"}
              data-paste-element={element + "_ICON"}
              decorative
              headingSize={variant}
              icon={IconChevronRight}
              transform={expanded ? "rotate(90deg)" : "rotate(0deg)"}
              transition="transform 170ms ease, translate 170ms ease"
              translate={button.isHovered ? "2px" : "0"}
            />
            <Box as="span" flexGrow={1} minWidth="size0">
              {content}
            </Box>
          </>
        ))}
      </Trigger>
    </Heading>
  );
}
