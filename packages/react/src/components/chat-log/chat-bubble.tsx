"use client";

import { type JSX, useContext } from "react";
import { cva } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { MessageVariantContext } from "./message-variant-context.ts";

export type ChatBubbleProps = Omit<BoxProps, "as"> & { element?: string };

const styles = /* @__PURE__ */ cva({
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    borderRadius: { base: "borderRadius20" },
    display: { base: "inline-block" },
    fontSize: { base: "fontSize30" },
    lineHeight: { base: "lineHeight20" },
    marginBottom: { base: "space30" },
    maxWidth: { base: "[100%]" },
    minWidth: { base: "size0" },
    overflowWrap: { base: "break-word" },
    paddingX: { base: "space40" },
    paddingY: { base: "space30" },
    whiteSpace: { base: "pre-wrap" },
  },
  variants: {
    variant: {
      inbound: {
        alignSelf: { base: "flex-start" },
        backgroundColor: { base: "colorBackgroundElevation" },
      },
      outbound: {
        alignSelf: { base: "flex-end" },
        backgroundColor: { base: "colorBackgroundInverseStrongerElevation" },
        color: { base: "colorTextInverse" },
      },
    },
  },
});

const Root = /* @__PURE__ */ styled(Box<"div">, styles);

export function ChatBubble({ element = "CHAT_BUBBLE", ...props }: ChatBubbleProps): JSX.Element {
  const variant = useContext(MessageVariantContext);

  return <Root {...props} data-paste-element={element} variant={variant} />;
}
