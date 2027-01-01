import type { JSX, ReactNode } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type TFootProps = Omit<BoxProps<"tfoot">, "as"> & { children: NonNullable<ReactNode> };

const Root = /* @__PURE__ */ styled(Box<"tfoot">, {
  base: { backgroundColor: { base: "colorBackgroundWeak" }, color: { base: "colorTextWeak" } },
});

export function TFoot(props: TFootProps): JSX.Element {
  return <Root {...props} as="tfoot" />;
}
