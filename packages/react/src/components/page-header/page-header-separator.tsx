import type { JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Part, type PartProps } from "./part.ts";

export type PageHeaderSeparatorProps = PartProps;

const Separator = /* @__PURE__ */ styled(Part, { base: { marginBottom: { base: "space60" } } });

export function PageHeaderSeparator({
  element = "PAGE_HEADER_SEPARATOR",
  ...props
}: PageHeaderSeparatorProps): JSX.Element {
  return <Separator data-element={element} {...props} />;
}
