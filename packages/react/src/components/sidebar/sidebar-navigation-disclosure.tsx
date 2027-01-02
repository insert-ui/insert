"use client";

import { type JSX, type ComponentPropsWithRef, useContext } from "react";
import { Disclosure } from "react-aria-components/Disclosure";
import { composeRenderProps } from "react-aria-components/composeRenderProps";
import { cx } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { SidebarContext } from "./sidebar-context.ts";

type Props = ComponentPropsWithRef<typeof Disclosure>;

export type SidebarNavigationDisclosureProps = Omit<
  BoxProps<typeof Disclosure>,
  "as" | "className"
> &
  Pick<Props, "className"> & { element?: string };

function Surface({
  className,
  rootClassName,
  ...props
}: Omit<Props, "className"> & {
  className?: string;
  rootClassName?: Props["className"];
}): JSX.Element {
  return (
    <Disclosure
      {...props}
      className={composeRenderProps(rootClassName, (name) => cx(className, name))}
    />
  );
}

const Root = /* @__PURE__ */ styled(Box<typeof Surface>, {
  base: { '&[hidden]:not([hidden="until-found" i]), &[data-collapsed]': { display: "none!" } },
});

export function SidebarNavigationDisclosure({
  className,
  element = "SIDEBAR_NAVIGATION_DISCLOSURE",
  ...props
}: SidebarNavigationDisclosureProps): JSX.Element {
  const { collapsed } = useContext(SidebarContext);

  return (
    <Root
      {...props}
      as={Surface}
      data-collapsed={collapsed || undefined}
      data-paste-element={element}
      rootClassName={className}
    />
  );
}
