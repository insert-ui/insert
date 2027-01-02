"use client";

import { Children, createContext, cloneElement, isValidElement } from "react";
import { InlineControlGroup, type InlineControlGroupProps } from "../inline-control-group/index.ts";
import type { CheckboxProps } from "./checkbox.tsx";

export type CheckboxGroupProps = InlineControlGroupProps & {
  isSelectAll?: boolean;
  name: string;
  onChange?: (checked: boolean) => void;
};

export const CheckboxContext = createContext<Pick<
  CheckboxGroupProps,
  "disabled" | "errorText" | "name" | "onChange"
> | null>(null);

export function CheckboxGroup({
  children,
  element = "CHECKBOX_GROUP",
  isSelectAll,
  name,
  onChange,
  ...props
}: CheckboxGroupProps) {
  return (
    <CheckboxContext
      value={{ disabled: props.disabled, errorText: props.errorText, name, onChange }}
    >
      <InlineControlGroup {...props} element={element} name={name}>
        {isSelectAll
          ? Children.map(children, (child, index) =>
              isValidElement<CheckboxProps>(child)
                ? cloneElement(child, {
                    isSelectAll: index === 0,
                    isSelectAllChild: index !== 0 && props.orientation !== "horizontal",
                  })
                : child,
            )
          : children}
      </InlineControlGroup>
    </CheckboxContext>
  );
}
