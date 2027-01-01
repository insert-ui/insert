import type { JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type DescriptionListDetailsProps = Omit<BoxProps<"dd">, "as">;

const Root = /* @__PURE__ */ styled(Box<"dd">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    color: { base: "colorText" },
    fontSize: { base: "fontSize30" },
    fontWeight: { base: "fontWeightNormal" },
    lineHeight: { base: "lineHeight30" },
    marginInlineStart: { base: "space0" },
    overflowWrap: { base: "break-word" },
  },
});

export function DescriptionListDetails(props: DescriptionListDetailsProps): JSX.Element {
  return <Root {...props} as="dd" />;
}
