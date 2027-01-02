"use client";

import { useContext, type JSX } from "react";
import {
  TabPanels as AriaTabPanels,
  type TabPanelsProps as AriaTabPanelsProps,
} from "react-aria-components/Tabs";
import { mergeProps } from "react-aria/mergeProps";
import { Box } from "../box/index.ts";
import { Part, TabAppearance, translateProps, type PartProps } from "./tabs.tsx";

export type TabPanelsProps<T = object> = PartProps<AriaTabPanelsProps<T>>;

export function TabPanels<T>({
  children,
  className,
  dependencies,
  element,
  items,
  ref,
  render,
  style,
  translate,
  ...props
}: TabPanelsProps<T>): JSX.Element {
  const { orientation = "horizontal" } = useContext(TabAppearance);

  return (
    <AriaTabPanels
      className={className}
      dependencies={dependencies}
      items={items}
      ref={ref}
      render={(dom, values) => (
        <Box<typeof Part>
          as={Part}
          data-element={element ?? orientation.toUpperCase() + "_TAB_PANELS"}
          flex="1"
          {...translateProps(translate)}
          minWidth="size0"
          renderElement={render && ((attributes) => render(attributes, values))}
          {...{ '&[hidden]:not([hidden="until-found" i])': { display: "none!" } }}
          {...mergeProps(dom, props)}
        />
      )}
      style={style}
    >
      {children}
    </AriaTabPanels>
  );
}
