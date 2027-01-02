import type { JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import type { SidebarLayout } from "./sidebar-context.ts";

export type SidebarOverlayContentWrapperProps = Omit<BoxProps<"div">, "as"> & {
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
    },
  },
});

export function SidebarOverlayContentWrapper({
  collapsed: _collapsed,
  element = "SIDEBAR_OVERLAY_CONTENT_WRAPPER",
  variant = "default",
  ...props
}: SidebarOverlayContentWrapperProps): JSX.Element {
  return (
    <Part
      {...props}
      as="div"
      data-paste-element={element}
      reservation={variant === "compact" ? "compact" : "none"}
    />
  );
}
