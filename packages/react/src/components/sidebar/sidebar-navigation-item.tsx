"use client";

import { type JSX, type ReactNode, useContext } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { secureExternalLink } from "../anchor/index.ts";
import { Box, type BoxProps } from "../box/index.ts";
import { ScreenReaderOnly } from "../screen-reader-only/index.ts";
import { SidebarContext, NavigationContext } from "./sidebar-context.ts";
import { rowStyles } from "./navigation.styles.ts";

export type SidebarNavigationItemProps = Omit<BoxProps<"a">, "as"> & {
  children: NonNullable<ReactNode>;
  element?: string;
  href: string;
  icon?: ReactNode;
  selected?: boolean;
};

const Link = /* @__PURE__ */ styled(Box<"a">, rowStyles);

export function SidebarNavigationItem({
  children,
  element = "SIDEBAR_NAVIGATION_ITEM",
  hidden,
  href,
  icon,
  selected = false,
  ...props
}: SidebarNavigationItemProps): JSX.Element {
  const { collapsed } = useContext(SidebarContext);
  const { hideItemsOnCollapse, hierarchical, nested } = useContext(NavigationContext);
  const indent = collapsed ? "compact" : nested ? "nested" : hierarchical ? "hierarchical" : "flat";

  return (
    <Link
      {...secureExternalLink(href)}
      {...props}
      aria-current={props["aria-current"] ?? (selected ? "page" : undefined)}
      as="a"
      current={selected}
      data-paste-element={element}
      hidden={(collapsed && (hideItemsOnCollapse || !icon)) || hidden}
      href={href}
      indent={indent}
    >
      {icon && (
        <Box aria-hidden="true" as="span" display="inline-flex">
          {icon}
        </Box>
      )}
      {collapsed ? <ScreenReaderOnly>{children}</ScreenReaderOnly> : children}
    </Link>
  );
}
