import type { JSX } from "react";
import type { asTags } from "../heading/index.ts";
import { styled } from "../../../styled-system/jsx/index.js";
import { Text, type TextProps } from "../text/index.ts";

export type CalloutHeadingProps = (
  | (Omit<TextProps<"h3">, "as"> & { as?: "h3" })
  | (TextProps<asTags> & { as: asTags })
) & { element?: string };

const Root = /* @__PURE__ */ styled(Text<"h3">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    color: { base: "inherit" },
    fontWeight: { base: "fontWeightSemibold" },
  },
});

export function CalloutHeading(props: CalloutHeadingProps): JSX.Element;
export function CalloutHeading({
  element = "CALLOUT_HEADING",
  ...props
}: {
  className?: string;
  element?: string;
}) {
  return <Root as="h3" {...props} data-paste-element={element} />;
}
