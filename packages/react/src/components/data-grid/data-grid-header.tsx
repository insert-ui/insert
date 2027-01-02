import type { JSX } from "react";
import type { ThProps } from "../table/index.ts";
import { DataGridCell } from "./data-grid-cell.tsx";

export type DataGridHeaderProps = ThProps & { element?: string };

export function DataGridHeader(props: DataGridHeaderProps): JSX.Element {
  return <DataGridCell element="DATA_GRID_HEADER" scope="col" {...props} as="th" />;
}
