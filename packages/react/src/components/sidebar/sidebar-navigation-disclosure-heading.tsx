"use client";

import IconChevronDown from "@tabler/icons-react/icons/IconChevronDown";
import IconChevronRight from "@tabler/icons-react/icons/IconChevronRight";
import { type JSX, type ReactNode, type ComponentPropsWithRef, useContext } from "react";
import { Button } from "react-aria-components/Button";
import { DisclosureStateContext } from "react-aria-components/Disclosure";
import { composeRenderProps } from "react-aria-components/composeRenderProps";
import { cx } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { Icon } from "../icon/index.ts";
import { NavigationContext } from "./sidebar-context.ts";
import { rowStyles } from "./navigation.styles.ts";

type Props = ComponentPropsWithRef<typeof Button>;

export type SidebarNavigationDisclosureHeadingProps = Omit<
  BoxProps<typeof Button>,
  "as" | "className"
> &
  Pick<Props, "className"> & { element?: string; icon?: ReactNode; selected?: boolean };

function Trigger({
  buttonClassName,
  className,
  slot = "trigger",
  ...props
}: Omit<Props, "className"> & {
  buttonClassName?: Props["className"];
  className?: string;
}): JSX.Element {
  return (
    <Button
      {...props}
      className={composeRenderProps(buttonClassName, (name) => cx(className, name))}
      slot={slot}
    />
  );
}

const Heading = /* @__PURE__ */ styled(Box<typeof Trigger>, rowStyles);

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
      as={Trigger}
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
