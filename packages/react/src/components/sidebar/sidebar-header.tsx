import type { JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type SidebarHeaderProps = Omit<BoxProps<"div">, "as"> & { element?: string };

const Part = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none!" },
    alignItems: "center",
    boxShadow: "shadowElevationBottomInverse05",
    columnGap: "space50",
    display: "flex",
    flexShrink: 0,
    minHeight: "sizeTopbar",
    overflow: "hidden",
    paddingX: "space60",
    zIndex: "zIndex40",
  },
});

export function SidebarHeader({
  element = "SIDEBAR_HEADER",
  ...props
}: SidebarHeaderProps): JSX.Element {
  return <Part {...props} as="div" data-paste-element={element} />;
}
