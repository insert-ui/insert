"use client";

import { type JSX, useContext } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { SidebarContext } from "./sidebar-context.ts";

export type SidebarNavigationSeparatorProps = Omit<BoxProps<"hr">, "as"> & { element?: string };

const Part = /* @__PURE__ */ styled(Box<"hr">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none!" },
    borderColor: "colorBorderInverseWeaker",
    borderStyle: "none",
    borderTopStyle: "solid",
    borderTopWidth: "borderWidth10",
    marginY: "space40",
  },
});

export function SidebarNavigationSeparator({
  element = "SIDEBAR_NAVIGATION_SEPARATOR",
  hidden,
  ...props
}: SidebarNavigationSeparatorProps): JSX.Element {
  const { collapsed } = useContext(SidebarContext);

  return <Part {...props} as="hr" data-paste-element={element} hidden={collapsed || hidden} />;
}
