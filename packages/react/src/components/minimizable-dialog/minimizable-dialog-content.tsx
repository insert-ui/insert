"use client";

import { Box, type BoxProps } from "../box/index.ts";
import { useDialogContext } from "./minimizable-dialog-container.tsx";

export type MinimizableDialogContentProps = Omit<BoxProps, "as"> & { element?: string };

export function MinimizableDialogContent({
  element = "MINIMIZABLE_DIALOG_CONTENT",
  hidden,
  style,
  ...props
}: MinimizableDialogContentProps) {
  const state = useDialogContext();
  const collapsed = state.minimized || hidden;

  return (
    <Box
      borderBottomLeftRadius="borderRadius20"
      borderBottomRightRadius="borderRadius20"
      flexShrink="0"
      {...props}
      data-paste-element={element}
      hidden={collapsed}
      style={collapsed ? { ...style, display: "none" } : style}
    />
  );
}
