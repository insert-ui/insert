"use client";

import type { JSX } from "react";
import { StyledPanel, type DisclosurePanelProps } from "../disclosure/disclosure-panel.tsx";

export type SummaryDetailContentProps = DisclosurePanelProps;

export function SummaryDetailContent({
  element = "SUMMARY_DETAIL_CONTENT",
  ...props
}: SummaryDetailContentProps): JSX.Element {
  return <StyledPanel element={element} {...props} framed={false} />;
}
