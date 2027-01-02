"use client";

import { type JSX, useContext } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { BlockquoteUrl } from "./blockquote.tsx";

export type BlockquoteContentProps = Omit<BoxProps<"blockquote">, "as" | "cite">;

const Quote = /* @__PURE__ */ styled(Box<"blockquote">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    margin: { base: "space0" },
  },
});

export function BlockquoteContent(props: BlockquoteContentProps): JSX.Element {
  const url = useContext(BlockquoteUrl);

  return <Quote {...props} as="blockquote" cite={url} />;
}
