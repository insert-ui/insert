"use client";

import { styled } from "../../../styled-system/jsx/index.js";
import { useRef, type ReactNode } from "react";
import { FocusScope } from "react-aria/FocusScope";
import { mergeProps } from "react-aria/mergeProps";
import { mergeRefs } from "react-aria/mergeRefs";
import { useDialog } from "react-aria/useDialog";
import { Box, type BoxProps } from "../box/index.ts";
import { useDialogContext } from "./minimizable-dialog-container.tsx";

export type MinimizableDialogProps = Omit<BoxProps, "as" | "role" | "tabIndex" | "aria-modal"> & {
  "aria-label": string;
  children: ReactNode;
  element?: string;
};

const Frame = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    maxHeight: "[calc(100% - 3rem)]",
    maxWidth: "[calc(100% - 3rem)]",
  },
});

function Surface({
  element = "MINIMIZABLE_DIALOG",
  onKeyDown,
  ref,
  ...props
}: MinimizableDialogProps) {
  const state = useDialogContext();
  const node = useRef<HTMLDivElement>(null);
  const { dialogProps } = useDialog({ "aria-label": props["aria-label"] }, node);

  return (
    <Frame
      backgroundColor="colorBackgroundWeaker"
      borderRadius="borderRadius20"
      bottom="0"
      boxShadow="shadowElevationTop20"
      display="flex"
      flexDirection="column"
      insetInlineEnd="0"
      marginBottom={state.minimized ? "space0" : "space70"}
      marginInlineEnd="space70"
      overflowY="auto"
      position="fixed"
      width="size40"
      zIndex="zIndex80"
      {...mergeProps(dialogProps, props)}
      data-paste-element={element}
      onKeyDown={(event) => {
        onKeyDown?.(event);

        if (
          event.key === "Escape" &&
          !event.defaultPrevented &&
          !event.nativeEvent.isComposing &&
          event.nativeEvent.composedPath().includes(event.currentTarget) &&
          !event.currentTarget.querySelector(':is(:popover-open):not([popover="manual" i])')
        ) {
          event.stopPropagation();
          event.preventDefault();
          state.hide();
        }
      }}
      ref={mergeRefs(node, ref)}
    />
  );
}

export function MinimizableDialog(props: MinimizableDialogProps) {
  const state = useDialogContext();

  return state.isOpen ? (
    <FocusScope restoreFocus>
      <Surface {...props} />
    </FocusScope>
  ) : null;
}
