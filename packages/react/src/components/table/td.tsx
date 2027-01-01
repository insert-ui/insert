import type { JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { cellStyles } from "./cell.styles.ts";

export type TdProps = Omit<BoxProps<"td">, "as">;

const Root = /* @__PURE__ */ styled(Box<"td">, cellStyles);

export function Td(props: TdProps): JSX.Element {
  return <Root kind="data" {...props} as="td" />;
}
