"use client";

import { createContext, useContext, type JSX } from "react";
import { Box, type BoxProps } from "../box/index.ts";
import { ScreenReaderOnly } from "../screen-reader-only/index.ts";

export const RangeLabelContext = createContext<{
  element: string;
  end?: boolean;
  prefix: string;
  value: string;
} | null>(null);

export type SliderRangeLabelProps = Omit<BoxProps, "as" | "children" | "dangerouslySetInnerHTML">;

export function SliderRangeLabel(props: SliderRangeLabelProps): JSX.Element | null {
  const label = useContext(RangeLabelContext);

  if (!label) {
    return null;
  }

  const { element, end, prefix, value } = label;

  return (
    <Box data-paste-element={element} textAlign={end ? "end" : undefined} {...props}>
      <ScreenReaderOnly>{prefix} </ScreenReaderOnly>
      {value}
    </Box>
  );
}
