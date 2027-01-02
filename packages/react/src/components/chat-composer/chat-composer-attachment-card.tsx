"use client";

import IconX from "@tabler/icons-react/icons/IconX";
import { type JSX, type ReactNode, useContext } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { Button } from "../button/index.ts";
import { Icon } from "../icon/index.ts";
import { Stack } from "../stack/index.ts";
import { ComposerContext } from "./composer-context.ts";
import { ScreenReaderOnly } from "../screen-reader-only/index.ts";

export type ChatComposerAttachmentCardProps = Omit<BoxProps, "as"> & {
  attachmentIcon?: NonNullable<ReactNode>;
  children: NonNullable<ReactNode>;
  element?: string;
  i18nDismissLabel?: string;
  onDismiss?: () => void;
};

const Root = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    alignItems: { base: "center" },
    backgroundColor: { base: "colorBackgroundWeakerElevation" },
    borderRadius: { base: "borderRadius30" },
    columnGap: { base: "space30" },
    display: { base: "inline-flex" },
    padding: { base: "space40" },
    position: { base: "relative" },
    width: { base: "[100%]" },
  },
});

const Dismiss = /* @__PURE__ */ styled(Box<"div">, {
  base: { "&:dir(rtl)": { transform: "translate(-50%, -50%)" }, transform: "translate(50%, -50%)" },
});

export function ChatComposerAttachmentCard({
  attachmentIcon,
  children,
  element = "CHAT_COMPOSER_ATTACHMENT_CARD",
  i18nDismissLabel = "Remove attachment",
  onDismiss,
  ...props
}: ChatComposerAttachmentCardProps): JSX.Element {
  const context = useContext(ComposerContext);

  return (
    <Root {...props} data-paste-element={element}>
      {attachmentIcon && (
        <Box color="colorTextIcon" data-paste-element={element + "_ICON"}>
          {attachmentIcon}
        </Box>
      )}
      <Stack gap="space10" minWidth="size0" orientation="vertical">
        {children}
      </Stack>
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
            disabled={context?.disabled}
            onPress={() => {
              context?.editor.current?.focus();
              onDismiss();
            }}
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
