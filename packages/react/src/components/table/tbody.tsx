import type { JSX, ReactNode } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type TBodyProps = Omit<BoxProps<"tbody">, "as"> & { children: NonNullable<ReactNode> };

const Root = /* @__PURE__ */ styled(Box<"tbody">, {
  base: { backgroundColor: { base: "colorBackgroundWeakest" }, color: { base: "colorText" } },
});

export function TBody(props: TBodyProps): JSX.Element {
  return <Root {...props} as="tbody" />;
}
