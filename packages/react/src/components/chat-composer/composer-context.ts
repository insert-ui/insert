"use client";

import type { LexicalEditor } from "lexical";
import { createContext, type RefObject } from "react";

export const ComposerContext = createContext<{
  disabled: boolean;
  editor: RefObject<LexicalEditor | null>;
  setDisabled: (disabled: boolean) => void;
} | null>(null);
