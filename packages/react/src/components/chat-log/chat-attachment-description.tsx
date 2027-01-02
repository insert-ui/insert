"use client";

import { type JSX, useContext } from "react";
import { cva } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { MessageVariantContext } from "./message-variant-context.ts";

export type ChatAttachmentDescriptionProps = Omit<BoxProps, "as"> & {
  children: string;
  element?: string;
};

const styles = /* @__PURE__ */ cva({
  base: { fontSize: { base: "fontSize20" }, lineHeight: { base: "lineHeight20" } },
  variants: {
    variant: {
      inbound: { color: { base: "colorText" } },
      outbound: { color: { base: "colorTextInverse" } },
    },
  },
});

const Root = /* @__PURE__ */ styled(Box<"div">, styles);

export function ChatAttachmentDescription({
  element = "CHAT_ATTACHMENT_DESCRIPTION",
  ...props
}: ChatAttachmentDescriptionProps): JSX.Element {
  const variant = useContext(MessageVariantContext);

  return <Root {...props} data-paste-element={element} variant={variant} />;
}
