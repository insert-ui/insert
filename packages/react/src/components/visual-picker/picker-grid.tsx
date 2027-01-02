"use client";

import { createContext, type ReactNode } from "react";
import { Box } from "../box/index.ts";

export const HorizontalContext = createContext(false);

export function PickerGrid({ children, horizontal }: { children: ReactNode; horizontal: boolean }) {
  return (
    <HorizontalContext value={horizontal}>
      <Box
        display="grid"
        gap="space30"
        gridTemplateColumns={
          horizontal ? "repeat(auto-fit, minmax(min(100%, 10rem), 1fr))" : "minmax(0, 1fr)"
        }
      >
        {children}
      </Box>
    </HorizontalContext>
  );
}
