import type { JSX, ReactNode } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type TrProps = Omit<BoxProps<"tr">, "as"> & { children: NonNullable<ReactNode> };

const Root = /* @__PURE__ */ styled(Box<"tr">, {
  base: {
    "@layer table": {
      "&:where(table[data-striped] > * > tr:nth-of-type(even))": {
        backgroundColor: "colorBackgroundRowStriped",
      },
    },
    verticalAlign: { base: "middle" },
  },
});

export function Tr(props: TrProps): JSX.Element {
  return <Root {...props} as="tr" />;
}
