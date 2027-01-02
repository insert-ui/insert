"use client";

import { CheckboxGroup, type CheckboxGroupProps } from "../checkbox/index.ts";
import { PickerGrid } from "./picker-grid.tsx";

export type VisualPickerCheckboxGroupProps = CheckboxGroupProps & {
  fieldStyleProps?: never;
  isSelectAll?: never;
  onChange?: never;
};

export function VisualPickerCheckboxGroup({
  children,
  element = "VISUAL_PICKER_CHECKBOX_GROUP",
  orientation,
  ...props
}: VisualPickerCheckboxGroupProps) {
  return (
    <CheckboxGroup {...props} element={element}>
      <PickerGrid horizontal={orientation === "horizontal"}>{children}</PickerGrid>
    </CheckboxGroup>
  );
}
