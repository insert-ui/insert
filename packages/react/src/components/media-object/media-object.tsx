import type { FC, JSX } from "react";
import { cva } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import type { StyleProps } from "../../styling/style-props.ts";
import { Box } from "../box/index.ts";
import type { MediaProps, MediaTag } from "./media-props.ts";

type Alignment = { verticalAlign?: "center" | "top" };

export type MediaObjectProps<C extends MediaTag = "span"> = MediaProps<C> & Alignment;

const styles = /* @__PURE__ */ cva({
  base: {
    '&[hidden]:not([hidden="until-found"])': { display: "none" },
    display: { base: "flex" },
  },
  variants: {
    alignment: {
      center: { alignItems: { base: "center" } },
      top: { alignItems: { base: "flex-start" } },
    },
  },
});

const Root = /* @__PURE__ */ styled<FC<StyleProps>, typeof styles>(Box, styles);

export function MediaObject<C extends MediaTag = "span">(props: MediaObjectProps<C>): JSX.Element;
export function MediaObject({
  as = "span",
  verticalAlign = "top",
  ...props
}: Alignment & { as?: MediaTag }): JSX.Element {
  return <Root {...props} alignment={verticalAlign} as={as} />;
}
