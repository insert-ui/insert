import type { JSX } from "react";
import { TBody, type TBodyProps } from "../table/index.ts";

export type DataGridBodyProps = TBodyProps & { element?: string };

export function DataGridBody({
  element = "DATA_GRID_BODY",
  ...props
}: DataGridBodyProps): JSX.Element {
  return <TBody {...props} data-paste-element={element} />;
}
