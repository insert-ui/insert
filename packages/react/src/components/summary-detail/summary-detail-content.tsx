"use client";

import type { JSX } from "react";
import { DisclosurePanel, type DisclosureContentProps } from "../disclosure/disclosure-content.tsx";

export type SummaryDetailContentProps = DisclosureContentProps;

export function SummaryDetailContent({
  element = "SUMMARY_DETAIL_CONTENT",
  ...props
}: SummaryDetailContentProps): JSX.Element {
  return <DisclosurePanel element={element} {...props} framed={false} />;
}
