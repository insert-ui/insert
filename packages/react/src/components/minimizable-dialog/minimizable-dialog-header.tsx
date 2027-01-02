"use client";

import { ToggleButton } from "react-aria-components/ToggleButton";
import { useId, useRef } from "react";
import IconMinus from "@tabler/icons-react/icons/IconMinus";
import IconChevronUp from "@tabler/icons-react/icons/IconChevronUp";
import IconX from "@tabler/icons-react/icons/IconX";
import { Box, type BoxProps } from "../box/index.ts";
import { Button } from "../button/index.ts";
import { ButtonGroup } from "../button-group/index.ts";
import { Icon } from "../icon/index.ts";
import { useMinimized } from "./minimizable-dialog.tsx";

export type MinimizableDialogHeaderProps = Omit<BoxProps, "as"> & {
  element?: string;
  i18nDismissLabel: string;
  i18nMinimizeLabel: string;
};

export function MinimizableDialogHeader({
  children,
  element = "MINIMIZABLE_DIALOG_HEADER",
  hidden,
  i18nDismissLabel,
  i18nMinimizeLabel,
  style,
  ...props
}: MinimizableDialogHeaderProps) {
  const state = useMinimized();
  const headingId = useId();
  const previous = useRef(state.isSelected);

  return (
    <Box
      alignItems="center"
      backgroundColor={state.isSelected ? "colorBackgroundBodyElevation" : "colorBackgroundWeaker"}
      boxShadow={state.isSelected ? "shadowElevation10" : undefined}
      color="colorTextWeak"
      columnGap="space30"
      display="flex"
      flexShrink="0"
      flexWrap="wrap"
      padding="space70"
      paddingY="space40"
      {...props}
      data-paste-element={element}
      hidden={hidden}
      style={hidden ? { ...style, display: "none" } : style}
    >
      <Box
        as="h2"
        data-paste-element={element + "_HEADING"}
        flex="1 1 auto"
        fontSize="fontSize30"
        fontWeight="fontWeightSemibold"
        id={headingId}
        lineHeight="lineHeight30"
        margin="space0"
        overflowWrap="anywhere"
      >
        {children}
      </Box>
      <ButtonGroup aria-labelledby={headingId} columnGap="space30" flexWrap="nowrap">
        <Box
          _active={{ color: "colorTextPrimaryStrongest" }}
          _focus={{ outline: "2px solid currentColor", outlineOffset: "2px" }}
          _hover={{ color: "colorTextPrimaryStrongest" }}
          aria-label={i18nMinimizeLabel}
          as={ToggleButton}
          background="none"
          border="none"
          borderRadius="borderRadius20"
          color="colorTextIcon"
          cursor="pointer"
          data-paste-element={element + "_MINIMIZE_BUTTON"}
          display="flex"
          isSelected={state.isSelected}
          onChange={state.setSelected}
          padding="space0"
          ref={(button) => {
            if (button && previous.current !== state.isSelected) {
              previous.current = state.isSelected;
              button.focus();
            }
          }}
        >
          <Icon
            data-paste-element={element + "_MINIMIZE_ICON"}
            decorative
            icon={state.isSelected ? IconChevronUp : IconMinus}
            size="sizeIcon20"
          />
        </Box>
        <Button
          _focus={{ outline: "2px solid currentColor", outlineOffset: "2px" }}
          aria-label={i18nDismissLabel}
          data-paste-element={element + "_CLOSE_BUTTON"}
          size="reset"
          slot="close"
          variant="secondary_icon"
        >
          <Icon
            data-paste-element={element + "_CLOSE_ICON"}
            decorative
            icon={IconX}
            size="sizeIcon20"
          />
        </Button>
      </ButtonGroup>
    </Box>
  );
}
