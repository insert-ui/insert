"use client";

import { type JSX, useContext } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box } from "../box/index.ts";
import { SummaryLabelContext } from "./summary-detail.tsx";
import type { SummaryDetailHeadingProps } from "./summary-detail-heading.tsx";

export type SummaryDetailHeadingContentProps = Omit<SummaryDetailHeadingProps, "id">;

const Label = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none!" },
    minWidth: { base: "size0" },
    width: { base: "[100%]" },
  },
});

export function SummaryDetailHeadingContent({
  element = "SUMMARY_DETAIL_HEADING_CONTENT",
  ...props
}: SummaryDetailHeadingContentProps): JSX.Element {
  const id = useContext(SummaryLabelContext);

  return <Label {...props} data-paste-element={element} id={id} />;
}
