"use client";

import { type JSX, useContext } from "react";
import { Anchor, type AnchorProps } from "../anchor/index.ts";
import { Truncate } from "../truncate/index.ts";
import { MessageVariantContext } from "./message-variant-context.ts";

export type ChatAttachmentLinkProps = AnchorProps & { children: string; element?: string };

export function ChatAttachmentLink({
  children,
  element = "CHAT_ATTACHMENT_LINK",
  ...props
}: ChatAttachmentLinkProps): JSX.Element {
  const variant = useContext(MessageVariantContext);
  const linkVariant = props.variant ?? (variant === "inbound" ? "default" : "inverse");

  return (
    <Anchor
      color={linkVariant === "default" ? "colorTextLinkStrong" : "colorTextInverse"}
      variant={linkVariant}
      {...props}
      data-paste-element={element}
    >
      <Truncate title={children}>{children}</Truncate>
    </Anchor>
  );
}
