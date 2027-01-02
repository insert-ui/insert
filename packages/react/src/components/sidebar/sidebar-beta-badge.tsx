import type { JSX } from "react";
import {
  Badge,
  type BadgeButtonProps,
  type BadgeSpanProps,
  type BadgeBaseProps,
} from "../badge/index.ts";

export type SidebarBetaBadgeProps = Omit<BadgeBaseProps, "size" | "variant"> &
  (BadgeButtonProps | BadgeSpanProps);

export function SidebarBetaBadge({
  element = "SIDEBAR_BETA_BADGE",
  ...props
}: SidebarBetaBadgeProps): JSX.Element {
  return (
    <Badge
      _focus={{ boxShadow: "shadowFocusInverse" }}
      backgroundColor="colorBackgroundInverseStrong"
      boxShadow={
        props.as === "button"
          ? "shadowBorderBottomInverseNewWeaker"
          : "shadowBorderInverseNewWeaker"
      }
      color="colorTextInverseNew"
      {...props}
      element={element}
      size="small"
      variant="new"
    />
  );
}
