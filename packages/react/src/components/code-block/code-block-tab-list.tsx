import type { JSX } from "react";
import { TabList, type TabListProps } from "../tabs/index.ts";

export type CodeBlockTabListProps = TabListProps;

export function CodeBlockTabList({
  element = "CODE_BLOCK_TAB_LIST",
  ...props
}: CodeBlockTabListProps): JSX.Element {
  return <TabList element={element} {...props} />;
}
