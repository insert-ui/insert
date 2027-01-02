"use client";

import { createContext, useId } from "react";
import { Box, type BoxProps } from "../box/index.ts";

type Field = { disabled?: boolean; id: string; name: string; required?: boolean };

export const FileUploaderContext = createContext<Field>({ id: "", name: "" });

export type FileUploaderProps = Omit<BoxProps<"div">, "as" | "id"> &
  Omit<Field, "id"> & { element?: string; id?: string };

export function FileUploader({
  disabled,
  element = "FILE_UPLOADER",
  id,
  name,
  required,
  ...props
}: FileUploaderProps) {
  const generated = useId();

  return (
    <FileUploaderContext value={{ disabled, id: id ?? generated, name, required }}>
      <Box data-paste-element={element} maxWidth="size60" {...props} />
    </FileUploaderContext>
  );
}
