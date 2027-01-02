"use client";

import IconChevronDown from "@tabler/icons-react/icons/IconChevronDown";
import IconChevronRight from "@tabler/icons-react/icons/IconChevronRight";
import { type JSX, type ReactNode, useContext } from "react";
import { DisclosureStateContext } from "react-aria-components/Disclosure";
import { composeRenderProps } from "react-aria-components/composeRenderProps";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box } from "../box/index.ts";
import { TriggerButton, type TriggerProps } from "../disclosure/disclosure-trigger.tsx";
import { Icon } from "../icon/index.ts";
import { NavigationContext } from "./sidebar-context.ts";
import { rowStyles } from "./navigation.styles.ts";

export type SidebarNavigationDisclosureHeadingProps = TriggerProps & {
  icon?: ReactNode;
  selected?: boolean;
};

const Heading = /* @__PURE__ */ styled(Box<typeof TriggerButton>, rowStyles);

export function SidebarNavigationDisclosureHeading({
  children,
  className,
  element = "SIDEBAR_NAVIGATION_DISCLOSURE_HEADING",
  icon,
  selected = false,
  ...props
}: SidebarNavigationDisclosureHeadingProps): JSX.Element {
  const { nested } = useContext(NavigationContext);
  const expanded = useContext(DisclosureStateContext)?.isExpanded;

  return (
    <Heading
      {...props}
      as={TriggerButton}
      buttonClassName={className}
      current={selected}
      data-paste-element={element}
      indent={nested ? "nested" : "flat"}
    >
      {composeRenderProps(children, (label) => (
        <>
          <Icon decorative icon={expanded ? IconChevronDown : IconChevronRight} size="sizeIcon20" />
          {icon}
          {label}
        </>
      ))}
    </Heading>
  );
}
