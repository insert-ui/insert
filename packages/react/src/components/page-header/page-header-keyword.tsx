import type { JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Part, type PartProps } from "./part.ts";

export type PageHeaderKeywordProps = PartProps;

const Keyword = /* @__PURE__ */ styled(Part, {
  base: {
    alignItems: { base: "center" },
    color: { base: "colorTextWeak" },
    display: { base: "flex" },
    flexWrap: { base: "wrap" },
    fontSize: { base: "fontSize20" },
    fontWeight: { base: "fontWeightMedium" },
    gap: { base: "space30" },
    gridArea: { base: "keyword" },
    lineHeight: { base: "lineHeight20" },
    marginBottom: { base: "space30" },
  },
});

export function PageHeaderKeyword({
  element = "PAGE_HEADER_KEYWORD",
  ...props
}: PageHeaderKeywordProps): JSX.Element {
  return <Keyword data-element={element} {...props} />;
}
