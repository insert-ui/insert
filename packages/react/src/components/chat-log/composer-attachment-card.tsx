"use client";

import IconX from "@tabler/icons-react/icons/IconX";
import type { JSX, ReactNode } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { Button } from "../button/index.ts";
import { Icon } from "../icon/index.ts";
import { ScreenReaderOnly } from "../screen-reader-only/index.ts";

export type ComposerAttachmentCardProps = Omit<BoxProps, "as"> & {
  children: NonNullable<ReactNode>;
  element?: string;
  i18nDismissLabel?: string;
  onDismiss?: () => void;
};

const Root = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    backgroundColor: { base: "colorBackgroundBodyElevation" },
    borderRadius: { base: "borderRadius30" },
    display: { base: "inline-block" },
    paddingX: { base: "space40" },
    paddingY: { base: "space30" },
    position: { base: "relative" },
    width: { base: "[100%]" },
  },
});

const Dismiss = /* @__PURE__ */ styled(Box<"div">, {
  base: { "&:dir(rtl)": { transform: "translate(-50%, -50%)" }, transform: "translate(50%, -50%)" },
});

export function ComposerAttachmentCard({
  children,
  element = "COMPOSER_ATTACHMENT_CARD",
  i18nDismissLabel = "Remove attachment",
  onDismiss,
  ...props
}: ComposerAttachmentCardProps): JSX.Element {
  return (
    <Root {...props} data-paste-element={element}>
      {children}
      {onDismiss && (
        <Dismiss
          alignItems="center"
          backgroundColor="colorBackgroundBody"
          borderRadius="borderRadiusCircle"
          display="flex"
          insetInlineEnd="0"
          justifyContent="center"
          position="absolute"
          size="sizeIcon10"
          top="0"
        >
          <Button
            data-paste-element={element + "_REMOVE_BUTTON"}
            onPress={onDismiss}
            size="icon"
            variant="secondary_icon"
          >
            <Icon decorative icon={IconX} />
            <ScreenReaderOnly>{i18nDismissLabel}</ScreenReaderOnly>
          </Button>
        </Dismiss>
      )}
    </Root>
  );
}
