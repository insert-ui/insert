"use client";

import { type JSX, useContext } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { PageHeaderSize } from "./page-header.tsx";
import { Part, type PartProps } from "./part.ts";

export type PageHeaderActionsProps = PartProps;

const Actions = /* @__PURE__ */ styled(Part, {
  base: {
    "@container (min-width: 30rem)": {
      justifySelf: "end",
      marginTop: "space0",
      paddingInlineStart: "space70",
    },
    alignSelf: { base: "start" },
    display: { base: "flex" },
    flexWrap: { base: "wrap" },
    gap: { base: "space30" },
    gridArea: { base: "actions" },
    justifySelf: { base: "start" },
    marginTop: { base: "space40" },
  },
  variants: {
    density: {
      compact: { lineHeight: { base: "lineHeight60" } },
      default: { lineHeight: { base: "lineHeight90" } },
    },
  },
});

export function PageHeaderActions({
  element = "PAGE_HEADER_ACTIONS",
  ...props
}: PageHeaderActionsProps): JSX.Element {
  const size = useContext(PageHeaderSize);

  return <Actions data-element={element} density={size} {...props} />;
}
