"use client";

import { Button, type ButtonProps } from "../button/index.ts";
import { useDialogContext } from "./minimizable-dialog-container.tsx";

export type MinimizableDialogButtonProps = Exclude<ButtonProps, { as: "a" }> & {
  element?: string;
  toggle?: () => void;
};

export function MinimizableDialogButton({
  element = "MINIMIZABLE_DIALOG_BUTTON",
  onPress,
  toggle,
  ...props
}: MinimizableDialogButtonProps) {
  const state = useDialogContext();

  return (
    <Button
      {...props}
      aria-expanded={state.isOpen}
      aria-haspopup="dialog"
      data-paste-element={element}
      onPress={(event) => {
        onPress?.(event);
        (toggle ?? state.toggle)();
      }}
    />
  );
}
