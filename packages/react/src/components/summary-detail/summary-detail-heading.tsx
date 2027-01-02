import type { JSX, ReactNode } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type SummaryDetailHeadingProps = Omit<BoxProps, "as" | "children"> & {
  children: ReactNode;
  element?: string;
};

const Row = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none!" },
    alignItems: { base: "center" },
    columnGap: { base: "space40" },
    display: { base: "flex" },
  },
});

export function SummaryDetailHeading({
  element = "SUMMARY_DETAIL_HEADING",
  ...props
}: SummaryDetailHeadingProps): JSX.Element {
  return <Row {...props} data-paste-element={element} />;
}
