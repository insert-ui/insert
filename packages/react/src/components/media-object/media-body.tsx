import type { FC, JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import type { StyleProps } from "../../styling/style-props.ts";
import { Box } from "../box/index.ts";
import type { MediaProps, MediaTag } from "./media-props.ts";

export type MediaBodyProps<C extends MediaTag = "span"> = MediaProps<C>;

const Body = /* @__PURE__ */ styled<FC<StyleProps>>(Box, {
  base: {
    flex: { base: 1 },
    minWidth: { base: "size0" },
    overflowWrap: { base: "anywhere" },
  },
});

export function MediaBody<C extends MediaTag = "span">(props: MediaBodyProps<C>): JSX.Element;
export function MediaBody({ as = "span", ...props }: { as?: MediaTag }): JSX.Element {
  return <Body {...props} as={as} />;
}
