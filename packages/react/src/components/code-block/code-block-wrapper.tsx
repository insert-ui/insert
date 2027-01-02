import type { JSX } from "react";
import { Tabs, type TabsProps } from "../tabs/index.ts";

export type CodeBlockWrapperProps = Omit<TabsProps, "variant">;

export function CodeBlockWrapper({
  element = "CODE_BLOCK_WRAPPER",
  ...props
}: CodeBlockWrapperProps): JSX.Element {
  return (
    <Tabs
      backgroundColor="colorBackgroundInverseStrong"
      borderRadius="borderRadius20"
      element={element}
      flexWrap={props.orientation === "vertical" ? "wrap" : undefined}
      overflow="hidden"
      variant="inverse"
      {...props}
    />
  );
}
