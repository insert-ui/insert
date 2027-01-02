import type { JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type ChatComposerAttachmentDescriptionProps = Omit<BoxProps, "as"> & {
  children: string;
  element?: string;
};

const Root = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    color: { base: "colorTextWeak" },
    fontSize: { base: "fontSize20" },
    lineHeight: { base: "lineHeight20" },
  },
});

export function ChatComposerAttachmentDescription({
  element = "CHAT_COMPOSER_ATTACHMENT_DESCRIPTION",
  ...props
}: ChatComposerAttachmentDescriptionProps): JSX.Element {
  return <Root {...props} data-paste-element={element} />;
}
