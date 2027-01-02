import type { JSX } from "react";
import { THead, type THeadProps } from "../table/index.ts";

export type DataGridHeadProps = THeadProps & { element?: string };

export function DataGridHead({
  element = "DATA_GRID_HEAD",
  ...props
}: DataGridHeadProps): JSX.Element {
  return <THead {...props} data-paste-element={element} />;
}
