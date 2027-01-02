"use client";

import { type JSX, useContext } from "react";
import { PageHeaderSize } from "./page-header.tsx";
import { styled } from "../../../styled-system/jsx/index.js";
import { Part, type PartProps } from "./part.ts";

export type PageHeaderPrefixProps = PartProps;

const Prefix = /* @__PURE__ */ styled(Part, {
  base: { alignSelf: { base: "start" }, gridArea: { base: "prefix" } },
  variants: {
    density: {
      compact: { marginInlineEnd: { base: "space30" } },
      default: { marginInlineEnd: { base: "space40" } },
    },
  },
});

export function PageHeaderPrefix({
  element = "PAGE_HEADER_PREFIX",
  ...props
}: PageHeaderPrefixProps): JSX.Element {
  const size = useContext(PageHeaderSize);

  return <Prefix data-element={element} density={size} {...props} />;
}
