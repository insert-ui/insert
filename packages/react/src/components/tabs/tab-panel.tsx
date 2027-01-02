"use client";

import { useContext, type JSX } from "react";
import {
  TabPanel as AriaTabPanel,
  type TabPanelProps as AriaTabPanelProps,
} from "react-aria-components/Tabs";
import { mergeProps } from "react-aria/mergeProps";
import { Box } from "../box/index.ts";
import { Part, TabAppearance, translateProps, type PartProps } from "./tabs.tsx";

export type TabPanelProps = PartProps<AriaTabPanelProps>;

export function TabPanel(props: TabPanelProps): JSX.Element;
// React Aria adds the item value to collection children. Keep it off the DOM.
export function TabPanel({
  children,
  className,
  element,
  hidden,
  id,
  ref,
  render,
  shouldForceMount = true,
  style,
  translate,
  value,
  ...props
}: TabPanelProps & { value?: unknown }): JSX.Element {
  const { orientation = "horizontal" } = useContext(TabAppearance);

  if (id == null) {
    throw new Error(
      "TabPanel requires an id. Give the tab and panel the same id or supply keyed items.",
    );
  }

  return (
    <AriaTabPanel
      {...{ value }}
      className={className}
      id={id}
      ref={ref}
      render={(dom, values) => (
        <Box<typeof Part>
          _focusVisible={{ boxShadow: "shadowFocusInset", outline: "none" }}
          as={Part}
          borderRadius="borderRadius20"
          data-element={element ?? orientation.toUpperCase() + "_TAB_PANEL"}
          {...translateProps(translate)}
          paddingTop="space60"
          renderElement={render && ((attributes) => render(attributes, values))}
          {...mergeProps(dom, props)}
          {...{ '&[hidden]:not([hidden="until-found" i])': { display: "none!" } }}
          hidden={values.isInert || hidden}
        />
      )}
      shouldForceMount={shouldForceMount}
      style={style}
    >
      {children}
    </AriaTabPanel>
  );
}
