"use client";

import { useContext } from "react";
import { Text, type TextProps } from "../text/index.ts";
import { ItemErrorContext } from "./file-uploader-item.tsx";

export type FileUploaderItemDescriptionProps = Omit<TextProps, "as" | "children"> & {
  children: string;
  element?: string;
};

export function FileUploaderItemDescription({
  element = "FILE_UPLOADER_ITEM_DESCRIPTION",
  ...props
}: FileUploaderItemDescriptionProps) {
  const error = useContext(ItemErrorContext);

  return (
    <Text
      color={error ? "colorTextError" : "colorTextWeak"}
      data-paste-element={element}
      fontSize="fontSize20"
      lineHeight="lineHeight20"
      {...props}
    />
  );
}
