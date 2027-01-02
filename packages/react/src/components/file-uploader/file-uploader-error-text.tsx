"use client";

import { useContext } from "react";
import { HelpText, type HelpTextProps } from "../help-text/index.ts";
import { FileUploaderContext } from "./file-uploader.tsx";

export type FileUploaderErrorTextProps = Omit<HelpTextProps, "id" | "variant">;

export function FileUploaderErrorText({
  element = "FILE_UPLOADER_ERROR_TEXT",
  ...props
}: FileUploaderErrorTextProps) {
  const { id } = useContext(FileUploaderContext);

  return (
    <HelpText element={element} role="alert" variant="error" {...props} id={id + "-error-text"} />
  );
}
