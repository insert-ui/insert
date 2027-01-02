import type { JSX } from "react";
import { TabPanel, type TabPanelProps } from "../tabs/index.ts";

export type CodeBlockTabPanelProps = TabPanelProps;

export function CodeBlockTabPanel({
  element = "CODE_BLOCK_TAB_PANEL",
  ...props
}: CodeBlockTabPanelProps): JSX.Element {
  return <TabPanel element={element} flex="1" minWidth="size0" paddingTop="space0" {...props} />;
}
