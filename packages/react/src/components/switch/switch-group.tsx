"use client";

import { createContext, type JSX } from "react";
import {
  InlineControlGroupLayout,
  type InlineControlGroupProps,
} from "../inline-control-group/inline-control-group.tsx";

interface Group {
  disabled?: boolean;
  name: string;
  onChange?: (checked: boolean) => void;
}

export const SwitchGroupContext = createContext<(Group & { hasError: boolean }) | null>(null);

export type SwitchGroupProps = InlineControlGroupProps & Group & { fieldStyleProps?: never };

export function SwitchGroup({
  disabled,
  element = "SWITCH_GROUP",
  name,
  onChange,
  ...props
}: SwitchGroupProps): JSX.Element {
  // A disabled fieldset would also disable switches with an explicit disabled={false}.
  return (
    <SwitchGroupContext value={{ disabled, hasError: Boolean(props.errorText), name, onChange }}>
      <InlineControlGroupLayout
        {...props}
        element={element}
        legendDisabled={disabled}
        name={name}
      />
    </SwitchGroupContext>
  );
}
