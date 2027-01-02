"use client";

import { createContext, type JSX, type ComponentPropsWithRef } from "react";
import { Tabs as AriaTabs, type TabsProps as AriaTabsProps } from "react-aria-components/Tabs";
import { mergeProps } from "react-aria/mergeProps";
import { Box, type BoxProps } from "../box/index.ts";

export type Variant = "fitted" | "full_width" | "inverse" | "inverse_fitted" | "inverse_full_width";

export type PartProps<P> = Omit<BoxProps, "as" | keyof P> &
  Omit<P, "translate"> & {
    element?: string;
    translate?: BoxProps["translate"];
  };

export function translateProps(
  translate: BoxProps["translate"],
): Pick<BoxProps, "htmlTranslate" | "translate"> {
  if (translate === "yes") {
    return { htmlTranslate: "yes" };
  }

  if (translate === "no") {
    return { htmlTranslate: "no" };
  }

  return { translate };
}

type DivProps = ComponentPropsWithRef<"div">;

export function Part({
  renderElement,
  ...dom
}: DivProps & {
  renderElement?: (props: DivProps) => JSX.Element;
}): JSX.Element {
  return renderElement ? renderElement(dom) : <div {...dom} />;
}

export type TabsProps = PartProps<AriaTabsProps> & { variant?: Variant };

export const TabAppearance = /* @__PURE__ */ createContext<
  Pick<TabsProps, "orientation" | "variant">
>({});

export function Tabs({
  children,
  className,
  defaultSelectedKey,
  disabledKeys,
  element,
  id,
  isDisabled,
  keyboardActivation,
  onSelectionChange,
  orientation = "horizontal",
  ref,
  render,
  selectedKey,
  shouldFocusWrap,
  slot,
  style,
  translate,
  variant,
  ...props
}: TabsProps): JSX.Element {
  return (
    <TabAppearance.Provider value={{ orientation, variant }}>
      <AriaTabs
        className={className}
        defaultSelectedKey={defaultSelectedKey}
        disabledKeys={disabledKeys}
        id={id}
        isDisabled={isDisabled}
        keyboardActivation={keyboardActivation}
        onSelectionChange={onSelectionChange}
        orientation={orientation}
        ref={ref}
        render={(dom, values) => (
          <Box<typeof Part>
            as={Part}
            data-element={element ?? orientation.toUpperCase() + "_TABS"}
            display={orientation === "vertical" ? "flex" : undefined}
            {...translateProps(translate)}
            renderElement={render && ((attributes) => render(attributes, values))}
            {...{ '&[hidden]:not([hidden="until-found" i])': { display: "none!" } }}
            {...mergeProps(dom, props)}
          />
        )}
        selectedKey={selectedKey}
        shouldFocusWrap={shouldFocusWrap}
        slot={slot}
        style={style}
      >
        {children}
      </AriaTabs>
    </TabAppearance.Provider>
  );
}
