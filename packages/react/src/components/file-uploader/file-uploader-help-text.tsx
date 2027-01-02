"use client";

import { useContext } from "react";
import { HelpText, type HelpTextProps } from "../help-text/index.ts";
import { FileUploaderContext } from "./file-uploader.tsx";

export type FileUploaderHelpTextProps = Omit<HelpTextProps, "id" | "variant">;

export function FileUploaderHelpText({
  element = "FILE_UPLOADER_HELP_TEXT",
  ...props
}: FileUploaderHelpTextProps) {
  const { id } = useContext(FileUploaderContext);

  return <HelpText element={element} marginTop="space0" {...props} id={id + "-help-text"} />;
}
