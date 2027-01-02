import type { JSX } from "react";
import { Tab, type TabProps } from "../tabs/index.ts";

export type CodeBlockTabProps = TabProps;

export function CodeBlockTab({
  element = "CODE_BLOCK_TAB",
  ...props
}: CodeBlockTabProps): JSX.Element {
  return (
    <Tab
      _focusVisible={{ outline: "2px solid currentColor", outlineOffset: "-3px" }}
      element={element}
      {...props}
    />
  );
}
