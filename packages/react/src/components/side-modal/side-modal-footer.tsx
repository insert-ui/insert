import type { JSX, ReactNode } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type SideModalFooterProps = Omit<BoxProps, "as"> & {
  children: NonNullable<ReactNode>;
  element?: string;
};

const Footer = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    display: "flex",
    gridRow: "3",
    paddingBottom: "space90",
    paddingX: "space90",
  },
});

export function SideModalFooter({
  element = "SIDE_MODAL_FOOTER",
  ...props
}: SideModalFooterProps): JSX.Element {
  return <Footer {...props} data-paste-element={element} />;
}
