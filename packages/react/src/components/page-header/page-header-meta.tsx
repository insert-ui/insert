"use client";

import { type JSX, useContext } from "react";
import { PageHeaderSize } from "./page-header.tsx";
import { styled } from "../../../styled-system/jsx/index.js";
import { Part, type PartProps } from "./part.ts";

export type PageHeaderMetaProps = PartProps;

const Meta = /* @__PURE__ */ styled(Part, {
  base: {
    alignItems: { base: "center" },
    color: { base: "colorTextWeak" },
    display: { base: "flex" },
    flexWrap: { base: "wrap" },
    fontSize: { base: "fontSize20" },
    fontWeight: { base: "fontWeightMedium" },
    gridArea: { base: "meta" },
    lineHeight: { base: "lineHeight20" },
    maxWidth: { base: "size70" },
    rowGap: { base: "space30" },
  },
  variants: {
    density: {
      compact: { columnGap: { base: "space40" }, marginTop: { base: "space10" } },
      default: { columnGap: { base: "space50" }, marginTop: { base: "space40" } },
    },
  },
});

export function PageHeaderMeta({
  element = "PAGE_HEADER_META",
  ...props
}: PageHeaderMetaProps): JSX.Element {
  const size = useContext(PageHeaderSize);

  return <Meta data-element={element} density={size} {...props} />;
}
