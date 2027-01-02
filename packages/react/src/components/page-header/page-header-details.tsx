"use client";

import { type JSX, useContext } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { PageHeaderSize } from "./page-header.tsx";
import { Part, type PartProps } from "./part.ts";

export type PageHeaderDetailsProps = PartProps;

const Details = /* @__PURE__ */ styled(Part, {
  base: {
    "@container (min-width: 30rem)": {
      gridTemplateColumns: "min-content minmax(0, 1fr) fit-content(50%)",
    },
    display: { base: "grid" },
    gridTemplateColumns: { base: "min-content minmax(0, 1fr)" },
  },
  variants: {
    density: {
      compact: {
        "@container (min-width: 30rem)": {
          gridTemplateAreas:
            '"keyword keyword keyword" "prefix heading actions" "prefix meta ." "paragraph paragraph paragraph"',
        },
        gridTemplateAreas: {
          base: '"keyword keyword" "prefix heading" "prefix actions" "prefix meta" "paragraph paragraph"',
        },
        marginBottom: { base: "space50" },
      },
      default: {
        "@container (min-width: 30rem)": {
          gridTemplateAreas:
            '"keyword keyword keyword" "prefix heading actions" "meta meta meta" "paragraph paragraph paragraph"',
        },
        gridTemplateAreas: {
          base: '"keyword keyword" "prefix heading" "actions actions" "meta meta" "paragraph paragraph"',
        },
        marginBottom: { base: "space130" },
      },
    },
  },
});

export function PageHeaderDetails({
  element = "PAGE_HEADER_DETAILS",
  ...props
}: PageHeaderDetailsProps): JSX.Element {
  const size = useContext(PageHeaderSize);

  return <Details data-element={element} density={size} {...props} />;
}
