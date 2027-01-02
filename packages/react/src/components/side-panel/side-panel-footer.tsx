import type { JSX } from "react";
import { cva } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type SidePanelFooterProps = Omit<BoxProps, "as"> & {
  element?: string;
  variant?: "default" | "chat";
};

const styles = /* @__PURE__ */ cva({
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none!" },
    display: "flex",
    flexWrap: "wrap",
    gap: "space40",
    justifyContent: "flex-start",
    marginBottom: "spaceNegative70",
    paddingBottom: "space50",
    zIndex: "zIndex20",
  },
  variants: {
    variant: {
      chat: { paddingX: "space50" },
      default: { boxShadow: "shadowElevationTop05", paddingTop: "space50", paddingX: "space70" },
    },
  },
});

const Footer = /* @__PURE__ */ styled(Box<"div">, styles);

export function SidePanelFooter({
  element = "SIDE_PANEL_FOOTER",
  variant = "default",
  ...props
}: SidePanelFooterProps): JSX.Element {
  return <Footer {...props} data-paste-element={element} variant={variant} />;
}
