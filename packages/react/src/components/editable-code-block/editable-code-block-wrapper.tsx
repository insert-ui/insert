"use client";

import { createContext, type JSX, useState } from "react";
import { Box, type BoxProps } from "../box/index.ts";

export const HeaderId = /* @__PURE__ */ createContext<string | undefined>(undefined);

export const SetHeaderId = /* @__PURE__ */ createContext<
  ((id: string | undefined) => void) | undefined
>(undefined);

export type EditableCodeBlockWrapperProps = Omit<BoxProps, "as"> & { element?: string };

export function EditableCodeBlockWrapper({
  children,
  element = "EDITABLE_CODE_BLOCK_WRAPPER",
  ...props
}: EditableCodeBlockWrapperProps): JSX.Element {
  const [headerId, setHeaderId] = useState<string>();

  return (
    <Box
      backgroundColor="colorBackgroundInverseStrong"
      borderRadius="borderRadius20"
      data-element={element}
      overflow="hidden"
      {...{ '&[hidden]:not([hidden="until-found" i])': { display: "none!" } }}
      {...props}
    >
      <SetHeaderId value={setHeaderId}>
        <HeaderId value={headerId}>{children}</HeaderId>
      </SetHeaderId>
    </Box>
  );
}
