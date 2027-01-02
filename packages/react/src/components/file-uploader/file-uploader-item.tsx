"use client";

import IconAlertOctagonFilled from "@tabler/icons-react/icons/IconAlertOctagonFilled";
import IconTrash from "@tabler/icons-react/icons/IconTrash";
import IconX from "@tabler/icons-react/icons/IconX";
import { createContext, useContext, type ReactNode } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { Button } from "../button/index.ts";
import { Icon } from "../icon/index.ts";
import { Spinner } from "../spinner/index.ts";
import { FileUploaderContext } from "./file-uploader.tsx";

export const ItemErrorContext = createContext(false);

export type FileUploaderItemProps = Omit<BoxProps<"li">, "as"> & {
  element?: string;
  fileIcon?: ReactNode;
  i18nButtonText: string;
  i18nErrorText?: string;
  i18nLoadingText?: string;
  onButtonClick?: () => void;
} & (
    | { variant?: "default" }
    | { i18nErrorText: string; variant: "error" }
    | { i18nLoadingText: string; variant: "loading" }
  );

const Card = /* @__PURE__ */ styled(Box<"li">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    alignItems: "center",
    borderRadius: "borderRadius30",
    borderStyle: "solid",
    borderWidth: "borderWidth10",
    columnGap: "space40",
    display: { base: "grid" },
    gridTemplateColumns: "auto minmax(0, 1fr) auto",
    listStyleType: "none",
    padding: "space40",
  },
});

export function FileUploaderItem({
  children,
  element = "FILE_UPLOADER_ITEM",
  fileIcon,
  i18nButtonText,
  i18nErrorText,
  i18nLoadingText,
  onButtonClick,
  variant,
  ...props
}: FileUploaderItemProps) {
  const { disabled } = useContext(FileUploaderContext);
  const error = variant === "error";
  const loading = variant === "loading";

  const icon = error ? (
    <Icon color="colorTextIconError" icon={IconAlertOctagonFilled} title={i18nErrorText} />
  ) : loading ? (
    <Spinner title={i18nLoadingText} />
  ) : (
    fileIcon
  );

  return (
    <Card
      as="li"
      backgroundColor={error ? "colorBackgroundErrorWeakest" : "colorBackgroundBody"}
      borderColor={error ? "colorBorderError" : "colorBorderWeaker"}
      data-paste-element={element}
      {...props}
    >
      <Box color="colorTextIcon">{icon}</Box>
      <Box
        data-paste-element={element + "_CONTENT"}
        display="flex"
        flexDirection="column"
        rowGap="space10"
      >
        <ItemErrorContext value={error}>{children}</ItemErrorContext>
      </Box>
      <Button
        aria-label={i18nButtonText}
        data-paste-element={element + "_BUTTON"}
        disabled={disabled}
        onPress={onButtonClick}
        size="icon_small"
        type="button"
        variant="secondary_icon"
      >
        <Icon decorative icon={loading || error ? IconX : IconTrash} />
      </Button>
    </Card>
  );
}
