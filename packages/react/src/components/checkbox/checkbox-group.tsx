"use client";

import {
  Children,
  Fragment,
  type ReactNode,
  createContext,
  cloneElement,
  isValidElement,
} from "react";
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

function selectAllFields(children: ReactNode, horizontal: boolean) {
  let first = true;

  function visit(child: ReactNode): ReactNode {
    if (!isValidElement<CheckboxProps>(child)) {
      return child;
    }

    if (child.type === Fragment) {
      return Children.map(child.props.children, visit);
    }

    const summary = first;
    first = false;

    return cloneElement(child, {
      isSelectAll: summary,
      isSelectAllChild: !summary && !horizontal,
    });
  }

  return Children.map(children, visit);
}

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
        {isSelectAll ? selectAllFields(children, props.orientation === "horizontal") : children}
      </InlineControlGroup>
    </CheckboxContext>
  );
}
