"use client";

import { useContext } from "react";
import { RadioContext } from "../radio-group/radio-group.tsx";
import { PickerChoice, type PickerChoiceProps } from "./picker-choice.tsx";

export type VisualPickerRadioProps = PickerChoiceProps & { value: string };

export function VisualPickerRadio({
  disabled,
  hasError,
  name,
  onChange,
  value,
  ...props
}: VisualPickerRadioProps) {
  const group = useContext(RadioContext);

  return (
    <PickerChoice
      {...props}
      checked={group?.value === value}
      disabled={group?.disabled || disabled}
      hasError={hasError ?? group?.hasError}
      name={group?.name ?? name}
      onChange={onChange ?? (() => group?.onChange?.(value))}
      required={group?.required || props.required}
      type="radio"
      value={value}
    />
  );
}
