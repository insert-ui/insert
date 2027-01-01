"use client";

import { type JSX, type ReactNode, useContext } from "react";
import { cva } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { DisplayVariant } from "./ordered-display-list.tsx";

export type OrderedDisplayListItemProps = Omit<BoxProps<"li">, "as"> & { children: ReactNode };

const styles = /* @__PURE__ */ cva({
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    "& > div::before": {
      color: "colorTextWeak",
      content: "counter(list-item)",
      fontWeight: "fontWeightSemibold",
      textAlign: "right",
    },
  },
  variants: {
    variant: {
      heading20: {
        "& > div::before": {
          fontSize: "fontSize70",
          lineHeight: "lineHeight70",
          width: "sizeSquare100",
        },
        fontSize: { base: "fontSize40" },
        lineHeight: { base: "lineHeight40" },
      },
      heading30: {
        "& > div::before": {
          fontSize: "fontSize60",
          lineHeight: "lineHeight60",
          width: "sizeSquare80",
        },
        fontSize: { base: "fontSize40" },
        lineHeight: { base: "lineHeight40" },
      },
      heading40: {
        "& > div::before": {
          fontSize: "fontSize40",
          lineHeight: "lineHeight40",
          width: "sizeSquare70",
        },
        fontSize: { base: "fontSize30" },
        lineHeight: { base: "lineHeight30" },
      },
      heading50: {
        "& > div::before": {
          fontSize: "fontSize30",
          lineHeight: "lineHeight30",
          width: "sizeSquare60",
        },
        fontSize: { base: "fontSize30" },
        lineHeight: { base: "lineHeight30" },
      },
      heading60: {
        "& > div::before": {
          fontSize: "fontSize20",
          lineHeight: "lineHeight20",
          width: "sizeSquare60",
        },
        fontSize: { base: "fontSize20" },
        lineHeight: { base: "lineHeight20" },
      },
    },
  },
});

const Item = /* @__PURE__ */ styled(Box<"li">, styles);

export function OrderedDisplayListItem({
  children,
  style,
  value,
  ...props
}: OrderedDisplayListItemProps): JSX.Element {
  const variant = useContext(DisplayVariant);

  return (
    <Item
      {...props}
      as="li"
      style={value == null ? style : { counterSet: `list-item ${value}`, ...style }}
      value={value}
      variant={variant}
    >
      <Box
        alignItems="start"
        display="grid"
        gap="space70"
        gridTemplateColumns="auto minmax(0, 1fr)"
      >
        <div>{children}</div>
      </Box>
    </Item>
  );
}
