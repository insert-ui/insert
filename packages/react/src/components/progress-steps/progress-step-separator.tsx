import type { BoxProps } from "../box/index.ts";

export type ProgressStepSeparatorProps = Omit<BoxProps, "as"> & { element?: string };

export function ProgressStepSeparator(_props: ProgressStepSeparatorProps): null {
  return null;
}
