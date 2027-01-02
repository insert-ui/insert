import type { JSX, ReactNode } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

type NavigationName = { "aria-labelledby": string } | { "aria-label": string };

export type BreadcrumbProps = Omit<BoxProps<"nav">, "as" | "children"> &
  NavigationName & {
    children: NonNullable<ReactNode>;
  };

const Navigation = /* @__PURE__ */ styled(Box<"nav">, {
  base: { '&[hidden]:not([hidden="until-found" i])': { display: "none" } },
});

export function Breadcrumb({ children, ...props }: BreadcrumbProps): JSX.Element {
  return (
    <Navigation {...props} as="nav">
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
