"use client";

import { useContext, type JSX } from "react";
import { TabPanel as AriaTabPanel, type Key } from "react-aria-components/Tabs";
import { mergeProps } from "react-aria/mergeProps";
import { Box } from "../box/index.ts";
import { TabAppearance, type PartProps } from "./tabs.tsx";

export type TabPanelProps = Omit<PartProps, "id"> & { id: Key };

export function TabPanel({ children, element, hidden, id, ...props }: TabPanelProps): JSX.Element {
  const { orientation = "horizontal" } = useContext(TabAppearance);

  return (
    <AriaTabPanel
      id={id}
      render={(dom, { isInert }) => (
        <Box
          _focusVisible={{ boxShadow: "shadowFocusInset", outline: "none" }}
          borderRadius="borderRadius20"
          data-element={element ?? orientation.toUpperCase() + "_TAB_PANEL"}
          paddingTop="space60"
          {...mergeProps(dom, props)}
          {...{ '&[hidden]:not([hidden="until-found" i])': { display: "none!" } }}
          hidden={isInert || hidden}
        />
      )}
      shouldForceMount
    >
      {children}
    </AriaTabPanel>
  );
}
