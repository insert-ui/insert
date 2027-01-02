"use client";

import type { JSX, ReactNode } from "react";
import { mergeProps } from "react-aria/mergeProps";
import { Dialog } from "react-aria-components/Dialog";
import { Modal, ModalOverlay } from "react-aria-components/Modal";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { useSideModalContext } from "./side-modal-container.tsx";

export type SideModalProps = Omit<
  BoxProps<"section">,
  "as" | "id" | "role" | "tabIndex" | "children"
> & {
  "aria-label": string;
  children: ReactNode;
  element?: string;
  hideOnEsc?: boolean;
};

const Surface = /* @__PURE__ */ styled(Box<"section">, {
  base: {
    "@media (prefers-reduced-motion: no-preference)": {
      "@starting-style": { opacity: 0, transform: "translateX(100%)" },
      transition: "transform 220ms ease-out, opacity 220ms ease-out",
    },
    backgroundColor: "colorBackgroundWeaker",
    boxShadow: "shadowElevationLeft20",
    display: "grid",
    gridTemplateRows: "auto minmax(0, 1fr) auto",
    height: "[100%]",
    maxWidth: "[100vw]",
    outline: "none",
    overflowWrap: "anywhere",
    width: "size80",
  },
});

export function SideModal({
  "aria-label": label,
  children,
  element = "SIDE_MODAL",
  hidden,
  hideOnEsc = true,
  ref,
  ...props
}: SideModalProps): JSX.Element | null {
  const { id, state } = useSideModalContext();

  if (hidden) {
    return null;
  }

  return (
    <Box
      as={ModalOverlay}
      inset="0"
      isKeyboardDismissDisabled={!hideOnEsc}
      isOpen={state.isOpen}
      onOpenChange={state.setOpen}
      overflow="hidden"
      position="fixed"
      zIndex="zIndex80"
    >
      <Box
        as={Modal}
        bottom="0"
        data-paste-element={element + "_CONTAINER"}
        position="absolute"
        right="0"
        top="0"
      >
        <Dialog
          aria-describedby={props["aria-describedby"]}
          aria-label={label}
          aria-labelledby={props["aria-labelledby"]}
          id={id}
          ref={ref}
          render={(aria) => (
            <Surface as="section" {...mergeProps(aria, props)} data-paste-element={element} />
          )}
        >
          {children}
        </Dialog>
      </Box>
    </Box>
  );
}
