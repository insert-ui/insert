import type { JSX, ReactNode } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type SideModalFooterActionsProps = Omit<BoxProps, "as"> & {
  children: NonNullable<ReactNode>;
  element?: string;
};

const FooterActions = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    alignItems: "center",
    columnGap: "space50",
    display: "flex",
    flexGrow: 1,
    flexWrap: "wrap",
    justifyContent: "flex-start",
  },
});

export function SideModalFooterActions({
  element = "SIDE_MODAL_FOOTER_ACTIONS",
  ...props
}: SideModalFooterActionsProps): JSX.Element {
  return <FooterActions {...props} data-paste-element={element} />;
}
