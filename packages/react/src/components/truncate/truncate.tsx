import type { JSX, ReactNode } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type TruncateProps = Omit<BoxProps<"span">, "as" | "children" | "title"> & {
  as?: keyof JSX.IntrinsicElements;
  children: NonNullable<ReactNode>;
  title: string;
};

const Line = /* @__PURE__ */ styled(Box<"span">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    display: { base: "inline-block" },
    maxWidth: { base: "[100%]" },
    overflow: { base: "hidden" },
    textDecoration: { base: "inherit" },
    textOverflow: { base: "ellipsis" },
    verticalAlign: { base: "bottom" },
    whiteSpace: { base: "nowrap" },
  },
});

export function Truncate(props: TruncateProps): JSX.Element {
  return <Line {...props} as="span" />;
}
