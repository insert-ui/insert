"use client";

import { useContext, type JSX } from "react";
import { TabList, type TabListProps } from "../tabs/index.ts";
import { TabAppearance } from "../tabs/tabs.tsx";

export type CodeBlockTabListProps<T = object> = TabListProps<T>;

export function CodeBlockTabList<T>({
  element = "CODE_BLOCK_TAB_LIST",
  ...props
}: CodeBlockTabListProps<T>): JSX.Element {
  const vertical = useContext(TabAppearance).orientation === "vertical";

  return (
    <TabList
      element={element}
      flexBasis={vertical ? "40%" : undefined}
      marginInlineEnd={vertical ? "space20" : undefined}
      minWidth="size0"
      {...props}
    />
  );
}
