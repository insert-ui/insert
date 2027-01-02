"use client";

import { createContext, type JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Part, type PartProps } from "./part.ts";

type Size = "default" | "compact";

export type PageHeaderProps = Omit<PartProps, "size"> & { size?: Size };

export const PageHeaderSize = /* @__PURE__ */ createContext<Size>("default");

const Root = /* @__PURE__ */ styled(Part, {
  base: {
    containerType: { base: "inline-size" },
    display: { base: "grid" },
    gridTemplateColumns: { base: "minmax(0, 1fr)" },
    // Firefox and Safari support this spelling before they support width: stretch.
    width: { base: "[-webkit-fill-available]" },
  },
});

export function PageHeader({
  element = "PAGE_HEADER",
  size = "default",
  ...props
}: PageHeaderProps): JSX.Element {
  return (
    <PageHeaderSize.Provider value={size}>
      <Root data-element={element} {...props} />
    </PageHeaderSize.Provider>
  );
}
