import type { CSSProperties, FC, JSX } from "react";
import { cva } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { token } from "../../../styled-system/tokens/index.js";
import type { SpacingToken } from "../../tokens/types.ts";
import type { StyleProps } from "../../styling/style-props.ts";
import { Box } from "../box/index.ts";
import type { MediaProps, MediaTag } from "./media-props.ts";

type FigureLayout = { align?: "start" | "end"; spacing?: SpacingToken };

export type MediaFigureProps<C extends MediaTag = "span"> = MediaProps<C> & FigureLayout;

const styles = /* @__PURE__ */ cva({
  base: {
    '&[hidden]:not([hidden="until-found"])': { display: "none" },
    display: { base: "flex" },
    flexShrink: { base: 0 },
  },
  variants: {
    side: {
      end: { marginInlineStart: { base: "var(--insert-figure-spacing)" } },
      start: { marginInlineEnd: { base: "var(--insert-figure-spacing)" } },
    },
  },
});

const Figure = /* @__PURE__ */ styled<FC<StyleProps & { style?: CSSProperties }>, typeof styles>(
  Box,
  styles,
);

export function MediaFigure<C extends MediaTag = "span">(props: MediaFigureProps<C>): JSX.Element;
export function MediaFigure({
  align = "start",
  as = "span",
  spacing = "space0",
  style,
  ...props
}: FigureLayout & { as?: MediaTag; style?: CSSProperties }): JSX.Element {
  const variables = { "--insert-figure-spacing": token.var(`spacings.${spacing}`), ...style };

  return <Figure {...props} as={as} side={align} style={variables} />;
}
