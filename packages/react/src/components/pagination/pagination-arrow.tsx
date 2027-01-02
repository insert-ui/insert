"use client";

import IconArrowLeft from "@tabler/icons-react/icons/IconArrowLeft";
import IconArrowRight from "@tabler/icons-react/icons/IconArrowRight";
import { type FocusEvent, type JSX, useState } from "react";
import { mergeProps } from "react-aria/mergeProps";
import { Box } from "../box/index.ts";
import { Icon } from "../icon/index.ts";
import { PaginationButton, type PaginationButtonProps } from "./pagination-button.tsx";

export type PaginationArrowProps = PaginationButtonProps & {
  element?: string;
  isFocused?: boolean;
  isHovered?: boolean;
  label: string;
  variant: "back" | "forward";
  visibleLabel?: string;
};

export function PaginationArrow({
  element = "PAGINATION_ARROW",
  isFocused = false,
  isHovered = false,
  label,
  variant = "back",
  visibleLabel,
  ...props
}: PaginationArrowProps): JSX.Element {
  const [hovered, setHovered] = useState(isHovered);
  const [focused, setFocused] = useState(isFocused);

  function handleFocus(event: FocusEvent<HTMLElement>) {
    setFocused(true);
    const arrow = event.currentTarget;

    // React can skip onBlur when it disables the focused button during a commit.
    arrow.addEventListener(
      "blur",
      () => {
        setFocused(false);
        queueMicrotask(() => {
          const { activeElement, body } = arrow.ownerDocument;

          if (activeElement !== body || arrow.getAttribute("aria-hidden") !== "true") {
            return;
          }

          const nav = arrow.closest("nav");

          const opposite = nav?.querySelector<HTMLElement>(
            '[data-pagination-arrow]:not([aria-hidden="true"])',
          );

          opposite?.focus();
        });
      },
      { once: true },
    );
  }

  const events = mergeProps(
    {
      onFocus: props.onFocus,
      onMouseEnter: props.onMouseEnter,
      onMouseLeave: props.onMouseLeave,
    },
    {
      onFocus: handleFocus,
      onMouseEnter: () => setHovered(true),
      onMouseLeave: () => setHovered(false),
    },
  );

  const icon = (
    <Box
      alignItems="center"
      as="span"
      backgroundColor="colorBackgroundBody"
      borderRadius="borderRadiusCircle"
      boxShadow={hovered && !focused ? "shadowBorderPrimary" : "shadowBorderWeak"}
      data-paste-element={element + "_ICON_WRAPPER"}
      display="flex"
      flexShrink={0}
      justifyContent="center"
      size="sizeSquare80"
      {...{ "&:dir(rtl)": { transform: "scaleX(-1)" } }}
    >
      <Icon
        color={hovered ? "colorTextPrimary" : undefined}
        data-paste-element={element + "_ICON"}
        decorative
        icon={variant === "back" ? IconArrowLeft : IconArrowRight}
      />
    </Box>
  );

  return (
    <PaginationButton
      borderRadius={visibleLabel ? "borderRadius10" : "borderRadiusCircle"}
      kind="arrow"
      opacity={props.disabled ? 0 : 1}
      visibility={props.disabled ? "hidden" : "visible"}
      {...props}
      {...events}
      aria-hidden={props.disabled}
      aria-label={label}
      data-pagination-arrow={variant}
      data-paste-element={element + "_BUTTON"}
    >
      {variant === "back" && icon}
      {visibleLabel && (
        <Box
          aria-hidden
          as="span"
          color={hovered ? "colorTextLink" : undefined}
          data-paste-element={element + "_TEXT"}
          fontWeight="fontWeightMedium"
        >
          {visibleLabel}
        </Box>
      )}
      {variant === "forward" && icon}
    </PaginationButton>
  );
}
