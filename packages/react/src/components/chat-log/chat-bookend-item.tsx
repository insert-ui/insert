import type { JSX } from "react";
import { Box, type BoxProps } from "../box/index.ts";

export type ChatBookendItemProps = Omit<BoxProps, "as"> & { element?: string };

export function ChatBookendItem({
  element = "CHAT_BOOKEND_ITEM",
  ...props
}: ChatBookendItemProps): JSX.Element {
  return <Box {...props} data-paste-element={element} />;
}
