import type { JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type SideModalBodyProps = Omit<BoxProps, "as"> & { element?: string };

const Body = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    gridRow: "2",
    overflowY: "auto",
    padding: "space90",
  },
});

export function SideModalBody({
  element = "SIDE_MODAL_BODY",
  ...props
}: SideModalBodyProps): JSX.Element {
  return <Body {...props} data-paste-element={element} />;
}
