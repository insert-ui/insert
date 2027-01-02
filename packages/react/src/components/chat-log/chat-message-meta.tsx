"use client";

import { type JSX, type ReactNode, useContext } from "react";
import { cva } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { MessageVariantContext } from "./message-variant-context.ts";

export type ChatMessageMetaProps = Omit<BoxProps, "as"> & {
  "aria-label": string;
  children: NonNullable<ReactNode>;
  element?: string;
};

const styles = /* @__PURE__ */ cva({
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    alignItems: { base: "center" },
    columnGap: { base: "space30" },
    display: { base: "flex" },
    fontWeight: { base: "fontWeightMedium" },
  },
  variants: {
    variant: {
      inbound: { justifyContent: { base: "flex-start" }, textAlign: { base: "start" } },
      outbound: { justifyContent: { base: "flex-end" }, textAlign: { base: "end" } },
    },
  },
});

const Root = /* @__PURE__ */ styled(Box<"div">, styles);

export function ChatMessageMeta({
  element = "CHAT_MESSAGE_META",
  ...props
}: ChatMessageMetaProps): JSX.Element {
  const variant = useContext(MessageVariantContext);

  return <Root {...props} data-paste-element={element} role="group" variant={variant} />;
}
