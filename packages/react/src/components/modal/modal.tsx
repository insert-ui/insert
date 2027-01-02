"use client";

import type { JSX } from "react";
import { ModalContext } from "./modal-context.ts";
import { ModalDialogContent, type ModalDialogContentProps } from "./modal-dialog-content.tsx";
import { ModalDialogOverlay } from "./modal-dialog-overlay.tsx";

export type ModalProps = ModalDialogContentProps & {
  isOpen: boolean;
  onDismiss: () => void;
};

export function Modal({ hidden, isOpen, onDismiss, ...props }: ModalProps): JSX.Element {
  return (
    <ModalContext value={{ onDismiss }}>
      <ModalDialogOverlay isOpen={isOpen && !hidden} onDismiss={onDismiss}>
        <ModalDialogContent {...props} />
      </ModalDialogOverlay>
    </ModalContext>
  );
}
