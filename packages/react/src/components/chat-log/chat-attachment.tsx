"use client";

import { type JSX, type ReactNode, useContext } from "react";
import type { BoxProps } from "../box/index.ts";
import { MediaObject, MediaFigure, MediaBody } from "../media-object/index.ts";
import { Stack } from "../stack/index.ts";
import { MessageVariantContext } from "./message-variant-context.ts";

export type ChatAttachmentProps = Omit<BoxProps, "as" | "verticalAlign"> & {
  attachmentIcon: NonNullable<ReactNode>;
  children: NonNullable<ReactNode>;
  element?: string;
};

export function ChatAttachment({
  attachmentIcon,
  children,
  element = "CHAT_ATTACHMENT",
  ...props
}: ChatAttachmentProps): JSX.Element {
  const variant = useContext(MessageVariantContext);

  return (
    <MediaObject {...props} as="div" data-paste-element={element} verticalAlign="center">
      <MediaFigure
        as="div"
        color={variant === "inbound" ? "colorTextIcon" : "colorTextInverse"}
        data-paste-element={element + "_ICON"}
        spacing="space30"
      >
        {attachmentIcon}
      </MediaFigure>
      <MediaBody as="div" data-paste-element={element + "_BODY"}>
        <Stack gap="space10" orientation="vertical">
          {children}
        </Stack>
      </MediaBody>
    </MediaObject>
  );
}
