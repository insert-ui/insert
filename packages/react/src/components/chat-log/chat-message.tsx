"use client";

import type { JSX } from "react";
import { cva } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { MessageVariantContext, type MessageVariants } from "./message-variant-context.ts";

export type ChatMessageProps = Omit<BoxProps, "as"> & {
  element?: string;
  variant: MessageVariants;
};

const styles = /* @__PURE__ */ cva({
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    display: { base: "flex" },
    flexDirection: { base: "column" },
  },
  variants: {
    variant: {
      inbound: { marginInlineEnd: { base: "space70" } },
      outbound: { marginInlineStart: { base: "space70" } },
    },
  },
});

const Root = /* @__PURE__ */ styled(Box<"div">, styles);

export function ChatMessage({
  element = "CHAT_MESSAGE",
  variant,
  ...props
}: ChatMessageProps): JSX.Element {
  return (
    <MessageVariantContext value={variant}>
      <Root {...props} data-paste-element={element} role="listitem" variant={variant} />
    </MessageVariantContext>
  );
}
