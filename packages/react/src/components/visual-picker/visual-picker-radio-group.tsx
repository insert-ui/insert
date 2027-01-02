"use client";

import { RadioGroup, type RadioGroupProps } from "../radio-group/index.ts";
import { PickerGrid } from "./picker-grid.tsx";

export type VisualPickerRadioGroupProps = RadioGroupProps & {
  onChange: (value: string) => void;
  value: string;
};

export function VisualPickerRadioGroup({
  children,
  element = "VISUAL_PICKER_RADIO_GROUP",
  orientation,
  ...props
}: VisualPickerRadioGroupProps) {
  return (
    <RadioGroup {...props} element={element}>
      <PickerGrid horizontal={orientation === "horizontal"}>{children}</PickerGrid>
    </RadioGroup>
  );
}
