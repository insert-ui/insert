"use client";

import { createContext, type JSX, type ReactNode } from "react";
import { Tabs as AriaTabs, type TabsProps as AriaTabsProps } from "react-aria-components/Tabs";
import { mergeProps } from "react-aria/mergeProps";
import { Box, type BoxProps } from "../box/index.ts";

export type Variant = "fitted" | "full_width" | "inverse" | "inverse_fitted" | "inverse_full_width";

export type PartProps = Omit<BoxProps, "as" | "children"> & {
  children: ReactNode;
  element?: string;
};

export type TabsProps = PartProps &
  Pick<
    AriaTabsProps,
    | "defaultSelectedKey"
    | "disabledKeys"
    | "isDisabled"
    | "keyboardActivation"
    | "onSelectionChange"
    | "orientation"
    | "selectedKey"
    | "shouldFocusWrap"
  > & { variant?: Variant };

export const TabAppearance = /* @__PURE__ */ createContext<
  Pick<TabsProps, "orientation" | "variant">
>({});

export function Tabs({
  children,
  defaultSelectedKey,
  disabledKeys,
  element,
  isDisabled,
  keyboardActivation,
  onSelectionChange,
  orientation = "horizontal",
  selectedKey,
  shouldFocusWrap,
  variant,
  ...props
}: TabsProps): JSX.Element {
  return (
    <TabAppearance.Provider value={{ orientation, variant }}>
      <AriaTabs
        defaultSelectedKey={defaultSelectedKey}
        disabledKeys={disabledKeys}
        isDisabled={isDisabled}
        keyboardActivation={keyboardActivation}
        onSelectionChange={onSelectionChange}
        orientation={orientation}
        render={(dom) => (
          <Box
            data-element={element ?? orientation.toUpperCase() + "_TABS"}
            display={orientation === "vertical" ? "flex" : undefined}
            {...{ '&[hidden]:not([hidden="until-found" i])': { display: "none!" } }}
            {...mergeProps(dom, props)}
          />
        )}
        selectedKey={selectedKey}
        shouldFocusWrap={shouldFocusWrap}
      >
        {children}
      </AriaTabs>
    </TabAppearance.Provider>
  );
}
