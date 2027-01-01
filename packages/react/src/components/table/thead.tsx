import type { JSX, ReactNode } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type THeadProps = Omit<BoxProps<"thead">, "as"> & {
  children: NonNullable<ReactNode>;
  stickyHeader?: boolean;
};

const Root = /* @__PURE__ */ styled(Box<"thead">, {
  base: { backgroundColor: { base: "colorBackgroundWeak" }, color: { base: "colorTextWeak" } },
});

export function THead({ stickyHeader, ...props }: THeadProps): JSX.Element {
  return (
    <Root
      position={stickyHeader ? "sticky" : undefined}
      top={stickyHeader ? "-1px" : undefined}
      zIndex={stickyHeader ? "zIndex10" : undefined}
      {...props}
      as="thead"
    />
  );
}
