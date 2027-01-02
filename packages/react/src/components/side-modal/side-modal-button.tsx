"use client";

import type { JSX } from "react";
import { Button, type ButtonProps } from "../button/index.ts";
import { useSideModalContext } from "./side-modal-container.tsx";

export type SideModalButtonProps = Extract<ButtonProps, { as?: "button" }> & { element?: string };

export function SideModalButton({
  element = "SIDE_MODAL_BUTTON",
  onPress,
  ...props
}: SideModalButtonProps): JSX.Element {
  const { id, state } = useSideModalContext();

  return (
    <Button
      {...props}
      aria-controls={state.isOpen ? id : undefined}
      aria-expanded={state.isOpen}
      aria-haspopup="dialog"
      data-paste-element={element}
      display={props.hidden === true ? "none" : props.display}
      onPress={(event) => {
        onPress?.(event);
        state.open();
      }}
    />
  );
}
