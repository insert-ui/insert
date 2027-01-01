import type { JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { cellStyles } from "./cell.styles.ts";

export type ThProps = Omit<BoxProps<"th">, "as">;

const Root = /* @__PURE__ */ styled(Box<"th">, cellStyles);

export function Th(props: ThProps): JSX.Element {
  return <Root kind="header" {...props} as="th" />;
}
