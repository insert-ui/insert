import type { JSX } from "react";
import { Box, type BoxProps } from "../box/index.ts";

export type ModalBodyProps = Omit<BoxProps, "as">;

export function ModalBody(props: ModalBodyProps): JSX.Element {
  return <Box overflowY="auto" paddingX="space90" paddingY="space10" {...props} />;
}
