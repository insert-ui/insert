"use client";

import { createContext, type JSX, useId } from "react";
import { Disclosure, type DisclosureProps } from "../disclosure/index.ts";

export type SummaryDetailProps = Omit<DisclosureProps, "variant">;

export const SummaryLabelContext = createContext<string | undefined>(undefined);

export function SummaryDetail({
  animated = false,
  element = "SUMMARY_DETAIL",
  ...props
}: SummaryDetailProps): JSX.Element {
  const labelId = useId();

  return (
    <SummaryLabelContext value={labelId}>
      <Disclosure
        animated={animated}
        display="flex"
        element={element}
        flexDirection="column"
        rowGap="space40"
        {...props}
      />
    </SummaryLabelContext>
  );
}
