"use client";

import { createContext } from "react";

export type SidebarLayout = { collapsed?: boolean; variant?: "default" | "compact" };

export const SidebarContext = createContext<
  Required<SidebarLayout> & { sidebarId?: string; sidebarNavigationSkipLinkID?: string }
>({ collapsed: false, variant: "default" });

export const NavigationContext = createContext({
  hideItemsOnCollapse: false,
  hierarchical: false,
  nested: false,
});
