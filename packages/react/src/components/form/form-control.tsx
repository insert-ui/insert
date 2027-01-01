import type { JSX, ReactNode } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type FormControlProps = Omit<BoxProps<"div">, "as" | "children"> & { children: ReactNode };

const Root = /* @__PURE__ */ styled(Box<"div">, {
  base: { flexGrow: { base: 1 }, minWidth: { base: "size0" } },
});

export function FormControl(props: FormControlProps): JSX.Element {
  return <Root {...props} as="div" />;
}
