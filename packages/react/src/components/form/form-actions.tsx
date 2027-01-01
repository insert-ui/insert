import type { JSX, ReactNode } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type FormActionsProps = Omit<BoxProps<"div">, "as" | "children"> & { children: ReactNode };

const Root = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    columnGap: { base: "space40" },
    display: { base: "flex" },
    flexDirection: { base: "row" },
    marginTop: { base: "space60" },
  },
});

export function FormActions(props: FormActionsProps): JSX.Element {
  return <Root {...props} as="div" />;
}
