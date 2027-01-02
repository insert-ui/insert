import type { JSX, ReactNode } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { StatusObject, type StatusBadgeVariants } from "../status-badge/index.ts";

export type StatusMenuItemChildProps = Omit<BoxProps, "as" | "children"> & {
  children: NonNullable<ReactNode>;
  element?: string;
  variant: StatusBadgeVariants;
};

const Content = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none!" },
    alignItems: { base: "center" },
    columnGap: { base: "space20" },
    display: { base: "flex" },
  },
});

export function StatusMenuItemChild({
  children,
  element = "MENU_ITEM_STATUS",
  variant,
  ...props
}: StatusMenuItemChildProps): JSX.Element {
  return (
    <Content {...props} data-paste-element={element}>
      {StatusObject[variant].icon}
      {children}
    </Content>
  );
}
