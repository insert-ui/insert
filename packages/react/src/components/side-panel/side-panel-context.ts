"use client";

import { createContext, type Dispatch, type SetStateAction, useContext, useState } from "react";

export interface SidePanelStateReturn {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
}

interface Context extends SidePanelStateReturn {
  i18nCloseSidePanelTitle: string;
  sidePanelId: string;
}

export const SidePanelContext = createContext<Context | null>(null);

export function useSidePanel(): Context {
  const panel = useContext(SidePanelContext);

  if (!panel) {
    throw new Error("Wrap Side Panel parts in a SidePanelContainer.");
  }

  return panel;
}

export function useSidePanelState({ open = false } = {}): SidePanelStateReturn {
  const [isOpen, setIsOpen] = useState(open);

  return { isOpen, setIsOpen };
}
