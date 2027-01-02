"use client";

import { type JSX, useContext } from "react";
import { StyledPanel, type DisclosurePanelProps } from "../disclosure/disclosure-panel.tsx";
import { NavigationContext } from "./sidebar-context.ts";

export type SidebarNavigationDisclosurePanelProps = DisclosurePanelProps;

export function SidebarNavigationDisclosurePanel({
  element = "SIDEBAR_NAVIGATION_DISCLOSURE_CONTENT",
  ...props
}: SidebarNavigationDisclosurePanelProps): JSX.Element {
  const navigation = useContext(NavigationContext);

  return (
    <NavigationContext value={{ ...navigation, nested: true }}>
      <StyledPanel element={element} paddingLeft="space60" {...props} framed={false} />
    </NavigationContext>
  );
}
