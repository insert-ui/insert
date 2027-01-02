"use client";

import type { JSX } from "react";
import { useToggleState } from "react-stately/useToggleState";
import { ActionButton, type ButtonProps, type ButtonSize } from "../button/button.tsx";

type Selection =
  | { defaultSelected?: boolean; isSelected?: never }
  | { defaultSelected?: never; isSelected: boolean };

export type ToggleButtonProps = Omit<
  Extract<ButtonProps, { as?: "button" }>,
  "aria-pressed" | "as" | "fullWidth" | "onChange" | "size" | "variant"
> &
  Selection &
  ButtonSize & {
    "aria-pressed"?: never;
    onChange?: (isSelected: boolean) => void;
    variant?: "secondary" | "secondary_icon" | "destructive_secondary";
  };

export function ToggleButton({
  defaultSelected,
  isSelected,
  onChange,
  onPress,
  variant = "secondary",
  ...props
}: ToggleButtonProps): JSX.Element {
  const state = useToggleState({ defaultSelected, isSelected, onChange });

  return (
    <ActionButton
      _pressed_disabled={
        props.disabled
          ? {
              backgroundColor: "colorBackgroundStrong",
              boxShadow: "shadowBorderWeaker",
              color: "colorTextWeakest",
            }
          : undefined
      }
      {...props}
      aria-pressed={state.isSelected}
      isToggle
      onPress={(event) => {
        state.toggle();
        onPress?.(event);
      }}
      style={props.hidden ? { ...props.style, display: "none" } : props.style}
      variant={variant}
    />
  );
}
