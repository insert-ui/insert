"use client";

import IconChevronsLeft from "@tabler/icons-react/icons/IconChevronsLeft";
import IconChevronsRight from "@tabler/icons-react/icons/IconChevronsRight";
import { type JSX, useContext } from "react";
import { Button, type ButtonProps } from "../button/index.ts";
import { Icon } from "../icon/index.ts";
import { SidebarContext } from "./sidebar-context.ts";

export type SidebarCollapseButtonProps = Omit<
  Extract<ButtonProps, { as?: "button" }>,
  "as" | "size" | "fullWidth" | "variant" | "children" | "aria-label"
> & { element?: string; i18nCollapseLabel: string; i18nExpandLabel: string };

export function SidebarCollapseButton({
  element = "SIDEBAR_COLLAPSE_BUTTON",
  i18nCollapseLabel,
  i18nExpandLabel,
  ...props
}: SidebarCollapseButtonProps): JSX.Element {
  const { collapsed, sidebarId } = useContext(SidebarContext);

  return (
    <Button
      {...props}
      aria-controls={sidebarId}
      aria-expanded={!collapsed}
      aria-label={collapsed ? i18nExpandLabel : i18nCollapseLabel}
      data-paste-element={element}
      data-sidebar-toggle=""
      size="icon"
      variant="inverse"
    >
      <Icon decorative icon={collapsed ? IconChevronsRight : IconChevronsLeft} size="sizeIcon20" />
    </Button>
  );
}
