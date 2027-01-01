import type { JSX, ReactNode } from "react";
import { Text, type TextProps } from "../text/index.ts";

export type PaginationLabelProps = Omit<TextProps, "as"> & {
  children: ReactNode;
  element?: string;
};

export function PaginationLabel({
  element = "PAGINATION_LABEL",
  ...props
}: PaginationLabelProps): JSX.Element {
  return (
    <Text
      color="colorTextWeak"
      fontWeight="fontWeightNormal"
      lineHeight="lineHeight50"
      textAlign="center"
      {...props}
      data-paste-element={element}
    />
  );
}
