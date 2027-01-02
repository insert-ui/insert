"use client";

import { createContext, type JSX, useId } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Disclosure, type DisclosureProps } from "../disclosure/index.ts";

export type SummaryDetailProps = Omit<DisclosureProps, "variant">;

export const SummaryLabelContext = createContext<string | undefined>(undefined);

const Root = /* @__PURE__ */ styled(Disclosure, {
  base: {
    display: { base: "flex" },
    flexDirection: { base: "column" },
    rowGap: { base: "space40" },
  },
});

export function SummaryDetail({
  animated = false,
  element = "SUMMARY_DETAIL",
  ...props
}: SummaryDetailProps): JSX.Element {
  const labelId = useId();

  return (
    <SummaryLabelContext value={labelId}>
      <Root animated={animated} element={element} {...props} />
    </SummaryLabelContext>
  );
}
