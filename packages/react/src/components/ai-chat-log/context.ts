"use client";

import { createContext } from "react";
import type { BoxProps } from "../box/index.ts";

export type Part = Omit<BoxProps, "as" | "size"> & { element?: string };

export type AIMessageVariants = "user" | "bot" | "agent";

export type Size = "default" | "fullScreen";

export const LogSize = createContext<Size>("default");

export const Message = createContext<{ id?: string; variant: AIMessageVariants }>({
  variant: "bot",
});
