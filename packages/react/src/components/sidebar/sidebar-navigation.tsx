"use client";

import { type JSX, useContext } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { SidebarContext, NavigationContext } from "./sidebar-context.ts";

export type SidebarNavigationProps = Omit<BoxProps<"nav">, "as"> & {
  "aria-label": string;
  element?: string;
  hideItemsOnCollapse?: boolean;
  hierarchical?: boolean;
};

const Nav = /* @__PURE__ */ styled(Box<"nav">, {
  base: {
    _focusVisible: { boxShadow: "shadowFocusInverseInset" },
    '&[hidden]:not([hidden="until-found" i])': { display: "none!" },
    maxHeight: "[100%]",
    overflowX: "hidden",
    overflowY: "auto",
    paddingX: "space50",
    paddingY: "space50",
  },
});

export function SidebarNavigation({
  element = "SIDEBAR_NAVIGATION",
  hideItemsOnCollapse = false,
  hierarchical = false,
  id,
  ...props
}: SidebarNavigationProps): JSX.Element {
  const { sidebarNavigationSkipLinkID } = useContext(SidebarContext);

  return (
    <NavigationContext value={{ hideItemsOnCollapse, hierarchical, nested: false }}>
      <Nav
        id={sidebarNavigationSkipLinkID ?? id}
        tabIndex={-1}
        {...props}
        as="nav"
        data-paste-element={element}
      />
    </NavigationContext>
  );
}
