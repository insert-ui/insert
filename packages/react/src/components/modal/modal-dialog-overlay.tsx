"use client";

import type { JSX, ReactNode } from "react";
import { ModalOverlay } from "react-aria-components/Modal";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type ModalDialogOverlayProps = Omit<
  BoxProps<typeof ModalOverlay>,
  "as" | "children" | "onOpenChange" | "defaultOpen" | "isDismissable"
> & {
  children: ReactNode;
  onDismiss?: () => void;
};

export const Overlay = /* @__PURE__ */ styled(Box<typeof ModalOverlay>, {
  base: {
    "@media (prefers-reduced-motion: no-preference)": {
      "&[data-entering]": { animation: "insertModalFade 180ms ease-out" },
      "&[data-exiting]": { animation: "insertModalFade 140ms ease-in reverse" },
    },
    "@media (width < 38rem)": { alignItems: "flex-end" },
    alignItems: "center",
    backgroundColor: "colorBackgroundOverlay",
    color: "colorText",
    display: "flex",
    fontFamily: "fontFamilyText",
    fontSize: "fontSize30",
    inset: "0",
    justifyContent: "center",
    lineHeight: "lineHeight30",
    position: "fixed",
    zIndex: "zIndex80",
  },
});

export function ModalDialogOverlay({
  children,
  hidden,
  isOpen = true,
  onDismiss,
  ...props
}: ModalDialogOverlayProps): JSX.Element {
  return (
    <Overlay
      {...props}
      as={ModalOverlay}
      isDismissable={!!onDismiss}
      isKeyboardDismissDisabled={!onDismiss || props.isKeyboardDismissDisabled}
      isOpen={isOpen && !hidden}
      onOpenChange={(open) => {
        if (!open) {
          onDismiss?.();
        }
      }}
    >
      {children}
    </Overlay>
  );
}
