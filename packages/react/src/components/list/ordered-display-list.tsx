"use client";

import { createContext, type JSX } from "react";
import { cva } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import type { HeadingVariants } from "../heading/index.ts";

type Variant = Exclude<HeadingVariants, "heading10">;

export type OrderedDisplayListProps = Omit<BoxProps<"ol">, "as"> & { variant?: Variant };

export const DisplayVariant = /* @__PURE__ */ createContext<Variant>("heading30");

const styles = /* @__PURE__ */ cva({
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    display: { base: "grid" },
    listStyleType: { base: "none" },
    margin: "space0",
    marginBottom: { base: "space70" },
    padding: "space0",
  },
  variants: {
    variant: {
      heading20: { gap: { base: "space100" } },
      heading30: { gap: { base: "space90" } },
      heading40: { gap: { base: "space80" } },
      heading50: { gap: { base: "space70" } },
      heading60: { gap: { base: "space60" } },
    },
  },
});

const Root = /* @__PURE__ */ styled(Box<"ol">, styles);

export function OrderedDisplayList({
  variant = "heading30",
  ...props
}: OrderedDisplayListProps): JSX.Element {
  return (
    <DisplayVariant value={variant}>
      <Root role="list" {...props} as="ol" variant={variant} />
    </DisplayVariant>
  );
}
