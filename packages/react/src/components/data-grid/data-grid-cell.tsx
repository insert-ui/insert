import type { JSX } from "react";
import { Td, Th, type TdProps, type ThProps } from "../table/index.ts";

export type DataGridCellProps = { element?: string } & (
  | (TdProps & { as?: "td" })
  | (ThProps & { as: "th" })
);

export function DataGridCell({
  as = "td",
  element = "DATA_GRID_CELL",
  ...props
}: DataGridCellProps): JSX.Element {
  const Cell = as === "th" ? Th : Td;

  return (
    <Cell
      _focus={{ boxShadow: "shadowFocusInset", outline: "none" }}
      {...props}
      data-paste-element={element}
      tabIndex={-1}
    />
  );
}
