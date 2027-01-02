import type { JSX } from "react";
import { Button, type ButtonProps } from "../button/index.ts";

type Action<T> = T extends ButtonProps
  ? Omit<T, "size" | "fullWidth" | "variant"> & { element?: string }
  : never;

export type SidebarHeaderIconButtonProps = Action<ButtonProps>;

export function SidebarHeaderIconButton({
  element = "SIDEBAR_HEADER_ICON_BUTTON",
  ...props
}: SidebarHeaderIconButtonProps): JSX.Element {
  return <Button {...props} data-paste-element={element} size="icon" variant="inverse" />;
}
