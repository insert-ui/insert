"use client";

import { useContext } from "react";
import { Box, type BoxProps } from "../box/index.ts";
import { FileUploaderContext } from "./file-uploader.tsx";

export type FileUploaderDropzoneTextProps = Omit<BoxProps<"span">, "as" | "id"> & {
  element?: string;
};

export function FileUploaderDropzoneText({
  element = "FILE_UPLOADER_DROPZONE_TEXT",
  ...props
}: FileUploaderDropzoneTextProps) {
  const { id } = useContext(FileUploaderContext);

  return (
    <Box
      as="span"
      data-paste-element={element}
      lineHeight="lineHeight20"
      {...props}
      id={id + "-dropzone-text"}
    />
  );
}
