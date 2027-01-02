"use client";

import type { JSX } from "react";
import type { InputElementProps } from "../input/index.ts";
import { InputField } from "../input/input.tsx";

export type DatePickerProps = Omit<InputElementProps, "type"> & { element?: string };

export function DatePicker({ element = "DATEPICKER", ...props }: DatePickerProps): JSX.Element {
  return (
    <InputField
      max="9999-12-31"
      {...props}
      data-paste-element={element + "_ELEMENT"}
      frameElement={element}
      type="date"
    />
  );
}
