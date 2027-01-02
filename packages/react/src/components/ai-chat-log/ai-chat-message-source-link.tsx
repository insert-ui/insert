"use client";

import { type JSX, type ReactNode } from "react";
import { Box } from "../box/index.ts";
import { type Part } from "./context.ts";
import { Anchor } from "../anchor/index.ts";

export type AIChatMessageSourceLinkProps = Part & {
  children: ReactNode;
  i18nExternalLinkLabel: string;
  i18nSourceLabel: string;
  number: string;
  url: string;
};

export function AIChatMessageSourceLink({
  children,
  element = "AI_CHAT_MESSAGE_SOURCE_LINK",
  i18nExternalLinkLabel,
  i18nSourceLabel,
  number,
  url,
  ...props
}: AIChatMessageSourceLinkProps): JSX.Element {
  return (
    <Box color="colorTextWeak" {...props} data-paste-element={element}>
      [{number}]{" "}
      <Box as="span" marginLeft="space10">
        {children}
      </Box>
      <Anchor
        href={url}
        i18nExternalLinkLabel={i18nExternalLinkLabel}
        marginLeft="space20"
        showExternal
      >
        {i18nSourceLabel}
      </Anchor>
    </Box>
  );
}
