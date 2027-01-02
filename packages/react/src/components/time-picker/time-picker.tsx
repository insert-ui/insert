"use client";

import type { JSX } from "react";
import type { InputElementProps } from "../input/index.ts";
import { InputField } from "../input/input.tsx";

export type TimePickerProps = Omit<InputElementProps, "type" | "step"> & { element?: string };

export function TimePicker({ element = "TIMEPICKER", ...props }: TimePickerProps): JSX.Element {
  return (
    <InputField
      {...props}
      data-paste-element={element + "_ELEMENT"}
      frameElement={element}
      step={undefined}
      type="time"
    />
  );
}
