"use client";

import { Box, type BoxProps } from "../box/index.ts";
import { useMinimized } from "./minimizable-dialog.tsx";

export type MinimizableDialogContentProps = Omit<BoxProps, "as"> & { element?: string };

export function MinimizableDialogContent({
  element = "MINIMIZABLE_DIALOG_CONTENT",
  hidden,
  style,
  ...props
}: MinimizableDialogContentProps) {
  const state = useMinimized();
  const collapsed = state.isSelected || hidden;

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
