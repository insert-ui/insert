"use client";

import { type JSX, useContext } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { SidebarContext } from "./sidebar-context.ts";

export type SidebarHeaderLabelProps = Omit<BoxProps<"span">, "as"> & { element?: string };

const Part = /* @__PURE__ */ styled(Box<"span">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none!" },
    color: "colorTextInverse",
    fontSize: "fontSize40",
    fontWeight: "fontWeightSemibold",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
});

export function SidebarHeaderLabel({
  element = "SIDEBAR_HEADER_LABEL",
  hidden,
  ...props
}: SidebarHeaderLabelProps): JSX.Element {
  const { collapsed } = useContext(SidebarContext);

  return <Part {...props} as="span" data-paste-element={element} hidden={collapsed || hidden} />;
}
