"use client";

import { createContext, type JSX, useId } from "react";
import { DisclosureRoot, type DisclosureProps } from "../disclosure/disclosure.tsx";

export type SummaryDetailProps = Omit<DisclosureProps, "variant">;

export const SummaryLabelContext = createContext<string | undefined>(undefined);

export function SummaryDetail({
  element = "SUMMARY_DETAIL",
  ...props
}: SummaryDetailProps): JSX.Element {
  const labelId = useId();

  return (
    <SummaryLabelContext value={labelId}>
      <DisclosureRoot {...props} element={element} summary />
    </SummaryLabelContext>
  );
}
