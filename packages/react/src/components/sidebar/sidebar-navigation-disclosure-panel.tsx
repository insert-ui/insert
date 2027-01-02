"use client";

import { type ComponentPropsWithRef, type JSX, useContext, useMemo } from "react";
import {
  DisclosurePanel as AriaPanel,
  DisclosureStateContext,
} from "react-aria-components/Disclosure";
import { composeRenderProps } from "react-aria-components/composeRenderProps";
import { mergeRefs } from "react-aria/mergeRefs";
import { cva, cx } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { NavigationContext } from "./sidebar-context.ts";

type PanelProps = ComponentPropsWithRef<typeof AriaPanel>;

export type SidebarNavigationDisclosurePanelProps = Omit<
  BoxProps<typeof AriaPanel>,
  "as" | "className"
> &
  Pick<PanelProps, "className"> & {
    element?: string;
  };

function Surface({
  className,
  panelClassName,
  ...props
}: Omit<PanelProps, "className"> & {
  className?: string;
  panelClassName?: PanelProps["className"];
}): JSX.Element {
  return (
    <AriaPanel
      {...props}
      className={composeRenderProps(panelClassName, (name) => cx(className, name))}
    />
  );
}

const styles = /* @__PURE__ */ cva({
  base: {
    "@media (prefers-reduced-motion: reduce)": { transition: "none!" },
    '&[aria-hidden="true"]': { opacity: 0, pointerEvents: "none" },
    '&[hidden]:not([hidden="until-found" i]), &[data-hidden]': { display: "none!" },
    '&[hidden="until-found" i]': {
      borderWidth: "borderWidth0",
      height: "size0",
      minHeight: "size0",
      overflow: "hidden",
      padding: "space0",
      position: "absolute",
    },
    paddingLeft: "space60",
  },
});

const Panel = /* @__PURE__ */ styled(Box<typeof Surface>, styles);

export function SidebarNavigationDisclosurePanel({
  className,
  element = "SIDEBAR_NAVIGATION_DISCLOSURE_CONTENT",
  hidden,
  ref,
  ...props
}: SidebarNavigationDisclosurePanelProps): JSX.Element {
  const navigation = useContext(NavigationContext);
  const expanded = useContext(DisclosureStateContext)?.isExpanded;

  const panelRef = useMemo(
    () => mergeRefs(expanded ? keepExpanded : restoreFocus, ref),
    [expanded, ref],
  );

  return (
    <NavigationContext value={{ ...navigation, nested: true }}>
      <Panel
        {...props}
        as={Surface}
        data-hidden={hidden || undefined}
        data-paste-element={element}
        panelClassName={className}
        ref={panelRef}
      />
    </NavigationContext>
  );
}

function restoreFocus(panel: HTMLDivElement | null): void {
  if (panel?.contains(panel.ownerDocument.activeElement)) {
    const trigger = panel.getAttribute("aria-labelledby");

    if (trigger) {
      panel.ownerDocument.getElementById(trigger)?.focus();
    }
  }
}

// React Aria 1.23 can finish a previous close after the panel reopens.
function keepExpanded(panel: HTMLDivElement | null) {
  if (!panel) {
    return;
  }

  const observer = new MutationObserver(() => {
    if (panel.getAttribute("hidden") === "until-found") {
      panel.removeAttribute("hidden");
    }
  });

  observer.observe(panel, { attributeFilter: ["hidden"] });

  return () => observer.disconnect();
}
