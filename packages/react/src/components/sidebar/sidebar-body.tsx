import type { JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type SidebarBodyProps = Omit<BoxProps<"div">, "as"> & { element?: string };

const Part = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none!" },
    flexGrow: 1,
    minHeight: "size0",
    overflow: "hidden",
  },
});

export function SidebarBody({ element = "SIDEBAR_BODY", ...props }: SidebarBodyProps): JSX.Element {
  return <Part {...props} as="div" data-paste-element={element} />;
}
