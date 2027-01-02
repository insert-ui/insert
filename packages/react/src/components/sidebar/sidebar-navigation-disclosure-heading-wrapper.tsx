import type { JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type SidebarNavigationDisclosureHeadingWrapperProps = Omit<BoxProps<"div">, "as"> & {
  element?: string;
};

const Part = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none!" },
    alignItems: "center",
    columnGap: "space30",
    display: "flex",
    justifyContent: "space-between",
  },
});

export function SidebarNavigationDisclosureHeadingWrapper({
  element = "SIDEBAR_NAVIGATION_DISCLOSURE_HEADING_WRAPPER",
  ...props
}: SidebarNavigationDisclosureHeadingWrapperProps): JSX.Element {
  return <Part {...props} as="div" data-paste-element={element} />;
}
