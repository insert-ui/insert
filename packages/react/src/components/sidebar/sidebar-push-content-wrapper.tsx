import type { JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import type { SidebarLayout } from "./sidebar-context.ts";

export type SidebarPushContentWrapperProps = Omit<BoxProps<"div">, "as"> & {
  element?: string;
} & SidebarLayout;

const Part = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    "@media (prefers-reduced-motion: reduce)": { transition: "none" },
    '&[hidden]:not([hidden="until-found" i])': { display: "none!" },
    transition: "margin-left 180ms ease",
  },
  variants: {
    reservation: {
      compact: { marginLeft: { sm: "[token(sizings.sizeSidebarCompact)]" } },
      none: {},
      wide: { marginLeft: { sm: "[token(sizings.sizeSidebar)]" } },
    },
  },
});

export function SidebarPushContentWrapper({
  collapsed = false,
  element = "SIDEBAR_PUSH_CONTENT_WRAPPER",
  variant = "default",
  ...props
}: SidebarPushContentWrapperProps): JSX.Element {
  return (
    <Part
      {...props}
      as="div"
      data-paste-element={element}
      reservation={!collapsed ? "wide" : variant === "compact" ? "compact" : "none"}
    />
  );
}
