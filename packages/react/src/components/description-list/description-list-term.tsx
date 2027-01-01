import type { JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type DescriptionListTermProps = Omit<BoxProps<"dt">, "as">;

const Root = /* @__PURE__ */ styled(Box<"dt">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    color: { base: "colorText" },
    fontSize: { base: "fontSize30" },
    fontWeight: { base: "fontWeightSemibold" },
    lineHeight: { base: "lineHeight30" },
  },
});

export function DescriptionListTerm(props: DescriptionListTermProps): JSX.Element {
  return <Root {...props} as="dt" />;
}
