import type { JSX, ReactNode } from "react";
import { cva } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type ButtonGroupProps = Omit<BoxProps, "as" | "children" | "role"> & {
  attached?: boolean;
  children: ReactNode;
};

const groupStyles = /* @__PURE__ */ cva({
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    display: { base: "inline-flex" },
    justifyContent: { base: "flex-start" },
    rowGap: { base: "space40" },
  },
  variants: {
    attached: {
      false: { columnGap: { base: "space40" }, flexWrap: { base: "wrap" } },
      true: { columnGap: { base: "[1px]" }, flexWrap: { base: "nowrap" }, isolation: "isolate" },
    },
  },
});

const Root = /* @__PURE__ */ styled(Box<"div">, groupStyles);

export function ButtonGroup({
  attached = false,
  justifyContent,
  ...props
}: ButtonGroupProps): JSX.Element {
  return (
    <Root
      {...props}
      as="div"
      attached={attached}
      data-insert-attached={attached || undefined}
      justifyContent={attached ? "flex-start" : justifyContent}
      role="group"
    />
  );
}
