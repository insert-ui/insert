"use client";

import { type JSX, useContext, useRef } from "react";
import { composeRenderProps } from "react-aria-components/composeRenderProps";
import { Dialog, DialogContext, OverlayTriggerStateContext } from "react-aria-components/Dialog";
import { Modal, ModalOverlay, type ModalOverlayProps } from "react-aria-components/Modal";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

type Name = { "aria-label": string } | { "aria-labelledby": string };

export type SideModalProps = Omit<BoxProps<typeof Dialog>, "as"> &
  Name &
  Pick<
    ModalOverlayProps,
    | "isOpen"
    | "defaultOpen"
    | "onOpenChange"
    | "isDismissable"
    | "isKeyboardDismissDisabled"
    | "shouldCloseOnInteractOutside"
    | "restoreFocus"
  > & { element?: string };

const Surface = /* @__PURE__ */ styled(Box<typeof Dialog>, {
  base: {
    "@media (prefers-reduced-motion: no-preference)": {
      "@starting-style": { opacity: 0, transform: "translateX(100%)" },
      transition: "transform 220ms ease-out, opacity 220ms ease-out",
    },
    backgroundColor: "colorBackgroundWeaker",
    boxShadow: "shadowElevationLeft20",
    color: "colorText",
    display: "grid",
    fontFamily: "fontFamilyText",
    fontSize: "fontSize30",
    gridTemplateRows: "auto minmax(0, 1fr) auto",
    height: "[100%]",
    lineHeight: "lineHeight30",
    maxWidth: "[100vw]",
    outline: "none",
    overflowWrap: "anywhere",
    width: "size80",
  },
});

function CloseHiddenTrigger({ close }: { close: () => void }): JSX.Element {
  // A controlled trigger can decline the request and stay open.
  const requested = useRef(false);

  return (
    <span
      hidden
      ref={(node) => {
        if (node && !requested.current) {
          requested.current = true;
          close();
        }
      }}
    />
  );
}

export function SideModal({
  children,
  defaultOpen,
  element = "SIDE_MODAL",
  hidden,
  isDismissable,
  isKeyboardDismissDisabled,
  isOpen,
  onOpenChange,
  restoreFocus,
  shouldCloseOnInteractOutside,
  ...props
}: SideModalProps): JSX.Element | null {
  const trigger = useContext(OverlayTriggerStateContext);
  // DialogTrigger supplies both contexts. Only the overlay state belongs inside the dialog.
  const dialog = useContext(DialogContext);

  if (hidden) {
    const ownsTrigger = dialog != null && isOpen === undefined && defaultOpen === undefined;

    return ownsTrigger && trigger?.isOpen ? <CloseHiddenTrigger close={trigger.close} /> : null;
  }

  return (
    <Box
      as={ModalOverlay}
      defaultOpen={defaultOpen}
      inset="0"
      isDismissable={isDismissable}
      isKeyboardDismissDisabled={isKeyboardDismissDisabled}
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      overflow="hidden"
      position="fixed"
      restoreFocus={restoreFocus}
      shouldCloseOnInteractOutside={shouldCloseOnInteractOutside}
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
        <Surface {...props} as={Dialog} data-paste-element={element}>
          {composeRenderProps(children, (content) => (
            <DialogContext value={null}>{content}</DialogContext>
          ))}
        </Surface>
      </Box>
    </Box>
  );
}
