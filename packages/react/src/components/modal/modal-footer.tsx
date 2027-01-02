import type { JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type ModalFooterProps = Omit<BoxProps, "as">;

const Footer = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    display: "flex",
    flexShrink: 0,
    flexWrap: "wrap",
    gap: "space50",
    padding: "space90",
  },
});

export function ModalFooter(props: ModalFooterProps): JSX.Element {
  return <Footer {...props} />;
}
