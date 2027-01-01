import type { JSX, ReactNode } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type BreadcrumbProps = Omit<BoxProps<"nav">, "as" | "children"> & {
  children: NonNullable<ReactNode>;
};

const Navigation = /* @__PURE__ */ styled(Box<"nav">, {
  base: { '&[hidden]:not([hidden="until-found" i])': { display: "none" } },
});

export function Breadcrumb({ children, ...props }: BreadcrumbProps): JSX.Element {
  return (
    <Navigation aria-label="breadcrumb" {...props} as="nav">
      <Box
        alignItems="center"
        as="ol"
        display="inline-flex"
        flexWrap="wrap"
        listStyleType="none"
        margin="space0"
        padding="space0"
      >
        {children}
      </Box>
    </Navigation>
  );
}
