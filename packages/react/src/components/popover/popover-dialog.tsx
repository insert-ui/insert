"use client";

import IconX from "@tabler/icons-react/icons/IconX";
import type { JSX } from "react";
import { composeRenderProps } from "react-aria-components/composeRenderProps";
import { Dialog, DialogContext } from "react-aria-components/Dialog";
import { OverlayArrow } from "react-aria-components/Tooltip";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { Button } from "../button/index.ts";
import { Icon } from "../icon/index.ts";

export type PopoverDialogProps = Omit<BoxProps<typeof Dialog>, "as"> & {
  i18nDismissLabel: string;
};

const Surface = /* @__PURE__ */ styled(Box<typeof Dialog>, {
  base: {
    "&[hidden]": { display: "none!" },
    backgroundColor: { base: "colorBackgroundWeaker" },
    borderRadius: { base: "borderRadius30" },
    boxShadow: { base: "shadowElevation10" },
    color: { base: "colorText" },
    maxHeight: { base: "inherit" },
    maxWidth: { base: "size50" },
    outline: { base: "none" },
    overflowWrap: { base: "anywhere" },
    overflowY: { base: "auto" },
    padding: { base: "space90" },
  },
});

const Arrow = /* @__PURE__ */ styled(Box<typeof OverlayArrow>, {
  base: {
    '&[data-placement="bottom"]': { clipPath: "polygon(0 100%,100% 100%,50% 50%)" },
    '&[data-placement="left"]': { clipPath: "polygon(0 0,0 100%,50% 50%)" },
    '&[data-placement="right"]': { clipPath: "polygon(100% 0,100% 100%,50% 50%)" },
    '&[data-placement="top"]': { clipPath: "polygon(0 0,100% 0,50% 50%)" },
    backgroundColor: { base: "inherit" },
    pointerEvents: "none",
    size: "sizeIcon20",
  },
});

export function PopoverDialog({
  children,
  i18nDismissLabel,
  ...props
}: PopoverDialogProps): JSX.Element {
  return (
    <Surface {...props} as={Dialog}>
      {composeRenderProps(children, (content) => (
        <>
          <Arrow as={OverlayArrow} />
          <Button
            aria-label={i18nDismissLabel}
            color="colorText"
            insetInlineEnd="0"
            margin="space30"
            padding="space20"
            position="absolute"
            size="reset"
            slot="close"
            top="0"
            variant="secondary_icon"
          >
            <Icon decorative icon={IconX} size="sizeIcon10" />
          </Button>
          <DialogContext value={null}>{content}</DialogContext>
        </>
      ))}
    </Surface>
  );
}
