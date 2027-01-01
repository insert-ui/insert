import type { JSX, ReactNode } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type OptionProps = Omit<BoxProps<"option">, "as" | "selected" | "value"> & {
  children: ReactNode;
  element?: string;
  value: string;
};

const Root = /* @__PURE__ */ styled(Box<"option">, {
  base: {
    fontFamily: "inherit",
    lineHeight: "lineHeight50",
    paddingInlineStart: "space20",
    paddingY: "space30",
  },
});

export function Option({ element = "OPTION", ...props }: OptionProps): JSX.Element {
  return <Root as="option" data-paste-element={element} {...props} />;
}
