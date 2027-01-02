"use client";

import { useContext, type ChangeEventHandler } from "react";
import { CheckboxContext } from "../checkbox/checkbox-group.tsx";
import { PickerChoice, type PickerChoiceProps } from "./picker-choice.tsx";

export type VisualPickerCheckboxProps = Omit<PickerChoiceProps, "required"> & {
  checked: boolean;
  indeterminate?: boolean;
  onChange: ChangeEventHandler<HTMLInputElement>;
};

export function VisualPickerCheckbox({
  disabled,
  hasError,
  name,
  ...props
}: VisualPickerCheckboxProps) {
  const group = useContext(CheckboxContext);

  return (
    <PickerChoice
      {...props}
      disabled={group?.disabled || disabled}
      hasError={hasError ?? Boolean(group?.errorText)}
      name={group?.name ?? name}
      type="checkbox"
    />
  );
}
