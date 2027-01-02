import type { JSX } from "react";
import { TFoot, type TFootProps } from "../table/index.ts";

export type DataGridFootProps = TFootProps & { element?: string };

export function DataGridFoot({
  element = "DATA_GRID_FOOT",
  ...props
}: DataGridFootProps): JSX.Element {
  return <TFoot {...props} data-paste-element={element} />;
}
