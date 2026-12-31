import type { FC, JSX, ReactNode } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import type { Target } from "../../styling/primitive.ts";
import type { StyleProps } from "../../styling/style-props.ts";
import { Box, type BoxProps } from "../box/index.ts";

export type ScreenReaderOnlyProps<C extends Target = "span"> = {
  children: NonNullable<ReactNode>;
} & (C extends "span" ? Omit<BoxProps<C>, "as"> & { as?: C } : BoxProps<C> & { as: C });

const Hidden = /* @__PURE__ */ styled<FC<StyleProps>>(Box, {
  base: {
    border: "none",
    clip: "rect(0 0 0 0)",
    clipPath: "inset(50%)",
    height: "[1px]",
    margin: "spaceNegative10",
    overflow: "hidden",
    padding: "space0",
    position: "absolute",
    textTransform: "none",
    whiteSpace: "nowrap",
    width: "[1px]",
  },
});

export function ScreenReaderOnly<C extends Target = "span">(
  props: ScreenReaderOnlyProps<C>,
): JSX.Element;
export function ScreenReaderOnly({ as = "span", ...props }: { as?: Target }) {
  return <Hidden as={as} {...props} />;
}
