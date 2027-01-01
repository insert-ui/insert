import type { JSX, ReactNode } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type FormProps = Omit<BoxProps<"form">, "as" | "children"> & { children: ReactNode };

const Root = /* @__PURE__ */ styled(Box<"form">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    display: { base: "flex" },
    flexDirection: { base: "column" },
    rowGap: { base: "space80" },
  },
});

export function Form(props: FormProps): JSX.Element {
  return <Root {...props} as="form" />;
}
