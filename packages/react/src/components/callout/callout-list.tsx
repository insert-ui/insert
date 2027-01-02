import type { JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type CalloutListProps = BoxProps<"ul" | "ol"> & { element?: string };

const Root = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    display: { base: "flex" },
    flexDirection: { base: "column" },
    margin: { base: "space0" },
    paddingLeft: { base: "space60" },
    rowGap: { base: "space30" },
  },
});

export function CalloutList(props: CalloutListProps): JSX.Element;
export function CalloutList({
  element = "CALLOUT_LIST",
  ...props
}: {
  className?: string;
  element?: string;
}) {
  return <Root {...props} data-paste-element={element} />;
}
