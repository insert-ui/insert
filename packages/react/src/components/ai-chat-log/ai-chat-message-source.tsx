"use client";

import { type JSX } from "react";
import { Box } from "../box/index.ts";
import type { BoxProps } from "../box/index.ts";
import { Footnote } from "../footnote/index.ts";

export type AIChatMessageSourceProps = Omit<BoxProps<"span">, "as" | "children"> & {
  children: string;
  element?: string;
};

export function AIChatMessageSource({
  children,
  element = "AI_CHAT_MESSAGE_SOURCE",
  ...props
}: AIChatMessageSourceProps): JSX.Element {
  return (
    <Box as="span" paddingX="space10" {...props} data-paste-element={element}>
      <Footnote element={element + "_FOOTNOTE"}>{children}</Footnote>
    </Box>
  );
}
