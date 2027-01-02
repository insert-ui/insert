"use client";

import type { JSX } from "react";
import { Badge, type BadgeBaseProps, type BadgeButtonProps } from "../badge/index.ts";
import { useSidePanel } from "./side-panel-context.ts";

export type SidePanelBadgeButtonProps = BadgeBaseProps &
  Omit<BadgeButtonProps, "as" | "onClick"> & { onClick?: BadgeButtonProps["onClick"] };

export function SidePanelBadgeButton({
  element = "SIDE_PANEL_BADGE",
  onClick,
  ...props
}: SidePanelBadgeButtonProps): JSX.Element {
  const { isOpen, setIsOpen, sidePanelId } = useSidePanel();

  return (
    <Badge
      {...props}
      aria-controls={isOpen ? sidePanelId : undefined}
      aria-expanded={isOpen}
      as="button"
      element={element}
      onClick={(event) => {
        onClick?.(event);

        if (event.defaultPrevented) {
          return;
        }

        if (!isOpen) {
          event.currentTarget.focus({ preventScroll: true });
        }

        setIsOpen(!isOpen);
      }}
    />
  );
}
