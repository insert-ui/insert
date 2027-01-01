"use client";

import { useContext, type JSX } from "react";
import { TabPanels as AriaTabPanels } from "react-aria-components/Tabs";
import { mergeProps } from "react-aria/mergeProps";
import { Box } from "../box/index.ts";
import { TabAppearance, type PartProps } from "./tabs.tsx";

export type TabPanelsProps = PartProps;

export function TabPanels({ children, element, ...props }: TabPanelsProps): JSX.Element {
  const { orientation = "horizontal" } = useContext(TabAppearance);

  return (
    <AriaTabPanels
      render={(dom) => (
        <Box
          data-element={element ?? orientation.toUpperCase() + "_TAB_PANELS"}
          flex="1"
          minWidth="size0"
          {...{ '&[hidden]:not([hidden="until-found" i])': { display: "none!" } }}
          {...mergeProps(dom, props)}
        />
      )}
    >
      {children}
    </AriaTabPanels>
  );
}
