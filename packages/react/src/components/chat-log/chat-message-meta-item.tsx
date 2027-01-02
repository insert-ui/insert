import type { JSX, ReactNode } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type ChatMessageMetaItemProps = Omit<BoxProps, "as"> & {
  children: NonNullable<ReactNode>;
  element?: string;
};

const Root = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    alignItems: { base: "flex-start" },
    color: { base: "colorTextWeak" },
    columnGap: { base: "space30" },
    display: { base: "flex" },
    fontSize: { base: "fontSize20" },
    lineHeight: { base: "lineHeight20" },
  },
});

export function ChatMessageMetaItem({
  element = "CHAT_MESSAGE_META_ITEM",
  ...props
}: ChatMessageMetaItemProps): JSX.Element {
  return <Root {...props} data-paste-element={element} />;
}
