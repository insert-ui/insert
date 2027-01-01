import type { JSX, ReactNode } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type FormControlTwoColumnProps = Omit<BoxProps<"div">, "as" | "children"> & {
  children: ReactNode;
};

const Root = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    columnGap: { base: "space50" },
    display: { base: "grid" },
    gridTemplateColumns: { base: "1fr 1fr" },
  },
});

export function FormControlTwoColumn(props: FormControlTwoColumnProps): JSX.Element {
  return <Root {...props} as="div" />;
}
