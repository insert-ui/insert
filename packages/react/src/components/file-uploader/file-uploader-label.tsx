"use client";

import { useContext } from "react";
import { Label, type LabelProps } from "../label/index.ts";
import { FileUploaderContext } from "./file-uploader.tsx";

export type FileUploaderLabelProps = Omit<
  Extract<LabelProps, { htmlFor: string | undefined }>,
  "as" | "id" | "htmlFor" | "required" | "disabled" | "optional" | "i18nOptionalLabel"
> & { element?: string };

export function FileUploaderLabel({
  element = "FILE_UPLOADER_LABEL",
  ...props
}: FileUploaderLabelProps) {
  const { disabled, id, required } = useContext(FileUploaderContext);

  return (
    <Label
      {...props}
      data-paste-element={element}
      disabled={disabled}
      htmlFor={id}
      id={id + "-label"}
      required={required}
    />
  );
}
