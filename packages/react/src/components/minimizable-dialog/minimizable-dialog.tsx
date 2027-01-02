"use client";

import { createContext, useContext, useState } from "react";
import { FocusScope } from "react-aria/FocusScope";
import { Overlay } from "react-aria/Overlay";
import { useObjectRef } from "react-aria/useObjectRef";
import { useOverlay } from "react-aria/useOverlay";
import { Dialog, OverlayTriggerStateContext } from "react-aria-components/Dialog";
import { useToggleState, type ToggleState } from "react-stately/useToggleState";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type MinimizableDialogProps = Omit<BoxProps<typeof Dialog>, "as"> & {
  defaultMinimized?: boolean;
  element?: string;
  isMinimized?: boolean;
  onMinimizedChange?: (minimized: boolean) => void;
};

const Minimized = createContext<ToggleState | null>(null);

export function useMinimized() {
  const state = useContext(Minimized);

  if (!state) {
    throw new Error("Place the header and content inside MinimizableDialog.");
  }

  return state;
}

const Frame = /* @__PURE__ */ styled(Box<typeof Dialog>, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    maxHeight: "[calc(100% - 3rem)]",
    maxWidth: "[calc(100% - 3rem)]",
  },
});

export function MinimizableDialog({
  defaultMinimized,
  element = "MINIMIZABLE_DIALOG",
  isMinimized,
  onMinimizedChange,
  ...props
}: MinimizableDialogProps) {
  const trigger = useContext(OverlayTriggerStateContext);

  const minimized = useToggleState({
    defaultSelected: defaultMinimized,
    isSelected: isMinimized,
    onChange: onMinimizedChange,
  });

  const [host, setHost] = useState<HTMLDivElement | null>(null);
  const boundary = useObjectRef<HTMLDivElement>(setHost);

  const { overlayProps } = useOverlay(
    { isOpen: trigger?.isOpen ?? false, onClose: trigger?.close },
    boundary,
  );

  if (!trigger) {
    throw new Error("Place MinimizableDialog inside DialogTrigger.");
  }

  if (!trigger.isOpen) {
    return null;
  }

  return (
    <Box
      display="contents"
      onKeyDown={(event) => {
        if (
          !event.defaultPrevented &&
          (event.key !== "Escape" ||
            !event.currentTarget.querySelector(':is(:popover-open):not([popover="manual" i])'))
        ) {
          overlayProps.onKeyDown?.(event);
        }
      }}
      ref={boundary}
    >
      {host && (
        <Overlay disableFocusManagement portalContainer={host}>
          <FocusScope restoreFocus>
            <Minimized value={minimized}>
              <Frame
                backgroundColor="colorBackgroundWeaker"
                borderRadius="borderRadius20"
                bottom="0"
                boxShadow="shadowElevationTop20"
                display="flex"
                flexDirection="column"
                insetInlineEnd="0"
                marginBottom={minimized.isSelected ? "space0" : "space70"}
                marginInlineEnd="space70"
                overflowY="auto"
                position="fixed"
                width="size40"
                zIndex="zIndex80"
                {...props}
                as={Dialog}
                data-paste-element={element}
              />
            </Minimized>
          </FocusScope>
        </Overlay>
      )}
    </Box>
  );
}
