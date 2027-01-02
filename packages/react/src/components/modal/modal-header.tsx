"use client";

import IconX from "@tabler/icons-react/icons/IconX";
import { type JSX, useContext } from "react";
import { Box, type BoxProps } from "../box/index.ts";
import { Button } from "../button/index.ts";
import { Icon } from "../icon/index.ts";
import { ModalContext } from "./modal-context.ts";

export type ModalHeaderProps = Omit<BoxProps, "as"> & { i18nDismissLabel: string };

export function ModalHeader({
  children,
  i18nDismissLabel,
  ...props
}: ModalHeaderProps): JSX.Element {
  const context = useContext(ModalContext);

  if (!context) {
    throw new Error("ModalHeader needs a Modal or ModalContext provider.");
  }

  return (
    <Box flexShrink={0} padding="space90" {...props}>
      <Box alignItems="flex-start" display="flex" gap="space70" justifyContent="space-between">
        <Box
          alignItems="center"
          alignSelf="center"
          display="flex"
          flexWrap="wrap"
          gap="space40"
          minWidth="size0"
          overflowWrap="anywhere"
        >
          {children}
        </Box>
        <Button
          aria-label={i18nDismissLabel}
          onPress={context.onDismiss}
          size="reset"
          variant="secondary_icon"
        >
          <Icon decorative icon={IconX} size="sizeIcon60" />
        </Button>
      </Box>
    </Box>
  );
}
