import type { JSX } from "react";
import { TabList, type TabListProps } from "../tabs/index.ts";

export type CodeBlockTabListProps<T = object> = TabListProps<T>;

export function CodeBlockTabList<T>({
  element = "CODE_BLOCK_TAB_LIST",
  ...props
}: CodeBlockTabListProps<T>): JSX.Element {
  return <TabList element={element} {...props} />;
}
