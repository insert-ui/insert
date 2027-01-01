import type { JSX, ReactNode } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type OptionGroupProps = Omit<BoxProps<"optgroup">, "as"> & {
  children: NonNullable<ReactNode>;
  element?: string;
  label: string;
};

const Root = /* @__PURE__ */ styled(Box<"optgroup">, {
  base: {
    backgroundColor: "inherit",
    color: "inherit",
    fontFamily: "inherit",
    fontStyle: "normal",
    fontWeight: "fontWeightMedium",
    margin: "space20",
  },
});

export function OptionGroup({ element = "OPTION_GROUP", ...props }: OptionGroupProps): JSX.Element {
  return <Root as="optgroup" data-paste-element={element} {...props} />;
}
