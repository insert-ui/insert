"use client";

import { type JSX, useContext, useRef } from "react";
import { DialogContext, OverlayTriggerStateContext } from "react-aria-components/Dialog";
import type { ModalOverlayProps } from "react-aria-components/Modal";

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

export function HiddenDialog({
  isOpen,
  defaultOpen,
}: Pick<ModalOverlayProps, "isOpen" | "defaultOpen">): JSX.Element | null {
  const trigger = useContext(OverlayTriggerStateContext);
  // DialogTrigger supplies both contexts. Only the overlay state belongs inside the dialog.
  const dialog = useContext(DialogContext);
  const ownsTrigger = dialog != null && isOpen === undefined && defaultOpen === undefined;

  return ownsTrigger && trigger?.isOpen ? <CloseHiddenTrigger close={trigger.close} /> : null;
}
