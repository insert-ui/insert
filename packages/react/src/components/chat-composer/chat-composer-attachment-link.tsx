"use client";

import type { JSX } from "react";
import {
  ChatAttachmentLink,
  type ChatAttachmentLinkProps,
} from "../chat-log/chat-attachment-link.tsx";

export type ChatComposerAttachmentLinkProps = ChatAttachmentLinkProps;

export function ChatComposerAttachmentLink({
  element = "CHAT_COMPOSER_ATTACHMENT_LINK",
  ...props
}: ChatComposerAttachmentLinkProps): JSX.Element {
  return <ChatAttachmentLink variant="default" {...props} element={element} />;
}
