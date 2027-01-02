import type { JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type SidebarFooterProps = Omit<BoxProps<"div">, "as"> & { element?: string };

const Part = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none!" },
    display: "flex",
    flexShrink: 0,
    justifyContent: "flex-end",
    padding: "space60",
  },
});

export function SidebarFooter({
  element = "SIDEBAR_FOOTER",
  ...props
}: SidebarFooterProps): JSX.Element {
  return <Part {...props} as="div" data-paste-element={element} />;
}
