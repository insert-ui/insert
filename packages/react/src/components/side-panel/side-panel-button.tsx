"use client";

import type { JSX } from "react";
import { Button, type ButtonProps } from "../button/index.ts";
import { useSidePanel } from "./side-panel-context.ts";

export type SidePanelButtonProps = Extract<ButtonProps, { as?: "button" }> & { element?: string };

export function SidePanelButton({
  element = "SIDE_PANEL_BUTTON",
  onPress,
  ...props
}: SidePanelButtonProps): JSX.Element {
  const { isOpen, setIsOpen, sidePanelId } = useSidePanel();

  return (
    <Button
      {...props}
      aria-controls={isOpen ? sidePanelId : undefined}
      aria-expanded={isOpen}
      data-paste-element={element}
      onPress={(event) => {
        if (!isOpen) {
          event.target.closest("button")?.focus({ preventScroll: true });
        }

        setIsOpen(!isOpen);
        onPress?.(event);
      }}
      style={props.hidden ? { ...props.style, display: "none" } : props.style}
    />
  );
}
