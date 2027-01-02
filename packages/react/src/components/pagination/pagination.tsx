import type { JSX, ReactNode } from "react";
import { Box, type BoxProps } from "../box/index.ts";

export type PaginationProps = Omit<BoxProps<"nav">, "as"> & {
  children: ReactNode;
  element?: string;
  label: string;
};

export function Pagination({
  element = "PAGINATION",
  label,
  ...props
}: PaginationProps): JSX.Element {
  return <Box {...props} aria-label={label} as="nav" data-paste-element={element} />;
}
