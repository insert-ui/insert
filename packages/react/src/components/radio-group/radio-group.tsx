"use client";

import { createContext } from "react";
import { InlineControlGroup, type InlineControlGroupProps } from "../inline-control-group/index.ts";

interface GroupState {
  disabled?: boolean;
  hasError: boolean;
  name: string;
  onChange?: (value: string) => void;
  required?: boolean;
  value?: string;
}

export const RadioContext = createContext<GroupState | null>(null);

export type RadioGroupProps = InlineControlGroupProps & {
  fieldStyleProps?: never;
  name: string;
  onChange?: (value: string) => void;
  value?: string;
};

export function RadioGroup({
  element = "RADIO_GROUP",
  onChange,
  value,
  ...props
}: RadioGroupProps) {
  const { disabled, errorText, name, required } = props;

  return (
    <RadioContext
      value={{ disabled, hasError: Boolean(errorText), name, onChange, required, value }}
    >
      <InlineControlGroup {...props} element={element} />
    </RadioContext>
  );
}
