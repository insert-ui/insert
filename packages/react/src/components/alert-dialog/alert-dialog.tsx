"use client";

import { type JSX, type ReactNode, useId } from "react";
import type { PressEvent } from "react-aria-components/Button";
import {
  Dialog,
  DialogContext,
  type DialogProps,
  type DialogRenderProps,
} from "react-aria-components/Dialog";
import { Modal, ModalOverlay } from "react-aria-components/Modal";
import { composeRenderProps } from "react-aria-components/composeRenderProps";
import { Box, type BoxProps } from "../box/index.ts";
import { Button } from "../button/index.ts";
import { ModalFooter, ModalFooterActions, ModalHeading } from "../modal/index.ts";
import { HiddenDialog } from "../modal/hidden-dialog.tsx";
import { Content } from "../modal/modal-dialog-content.tsx";
import { Overlay } from "../modal/modal-dialog-overlay.tsx";

export type AlertDialogProps = Omit<
  BoxProps<typeof Dialog>,
  "as" | "children" | "role" | "size"
> & {
  children: NonNullable<DialogProps["children"]>;
  destructive?: boolean;
  heading: string;
  i18nConfirmLabel: string;
  i18nDismissLabel: string;
  isConfirmDisabled?: boolean;
  onConfirm: (close: () => void, event: PressEvent) => void;
  overlayProps?: Omit<BoxProps<typeof ModalOverlay>, "as" | "children" | "hidden">;
};

export function AlertDialog({
  children,
  destructive,
  heading,
  hidden,
  i18nConfirmLabel,
  i18nDismissLabel,
  isConfirmDisabled,
  onConfirm,
  overlayProps,
  ...props
}: AlertDialogProps): JSX.Element | null {
  const title = useId();
  const description = useId();

  if (hidden) {
    return <HiddenDialog defaultOpen={overlayProps?.defaultOpen} isOpen={overlayProps?.isOpen} />;
  }

  return (
    <Overlay {...overlayProps} as={ModalOverlay}>
      <Box as={Modal} display="contents">
        <Content
          aria-describedby={description}
          aria-labelledby={title}
          overflowWrap="anywhere"
          {...props}
          as={Dialog}
          role="alertdialog"
          size="alert"
        >
          {composeRenderProps<ReactNode, DialogRenderProps, ReactNode>(
            children,
            (content, state) => (
              <>
                <ModalHeading flexShrink={0} id={title} padding="space90">
                  {heading}
                </ModalHeading>
                <Box id={description} overflowY="auto" paddingBottom="space90" paddingX="space90">
                  <DialogContext value={null}>{content}</DialogContext>
                </Box>
                <ModalFooter paddingTop="space0">
                  <ModalFooterActions>
                    <Button slot="close" variant="secondary">
                      {i18nDismissLabel}
                    </Button>
                    <Button
                      disabled={isConfirmDisabled}
                      onPress={(event) => onConfirm(state.close, event)}
                      variant={destructive ? "destructive" : "primary"}
                    >
                      {i18nConfirmLabel}
                    </Button>
                  </ModalFooterActions>
                </ModalFooter>
              </>
            ),
          )}
        </Content>
      </Box>
    </Overlay>
  );
}
