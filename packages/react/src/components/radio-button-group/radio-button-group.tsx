"use client";

import { createContext, type JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box } from "../box/index.ts";
import { InlineControlGroup, type InlineControlGroupProps } from "../inline-control-group/index.ts";

export type RadioButtonGroupProps = InlineControlGroupProps & {
  attached?: boolean;
  fieldStyleProps?: never;
  name: string;
  onChange?: (value: string) => void;
  value?: string;
};

type GroupState = Pick<
  RadioButtonGroupProps,
  "disabled" | "name" | "onChange" | "required" | "value"
> & {
  hasError: boolean;
};

export const RadioButtonContext = createContext<GroupState | null>(null);

const Row = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    "&[data-insert-attached]": { columnGap: "[1px]", flexWrap: "nowrap" },
    display: "flex",
    flexWrap: "wrap",
    gap: "space40",
    isolation: "isolate",
  },
});

export function RadioButtonGroup({
  attached = false,
  children,
  element = "RADIO_BUTTON_GROUP",
  onChange,
  value,
  ...props
}: RadioButtonGroupProps): JSX.Element {
  const { disabled, errorText, name, required } = props;

  return (
    <InlineControlGroup {...props} element={element}>
      <Row data-insert-attached={attached || undefined}>
        <RadioButtonContext
          value={{ disabled, hasError: Boolean(errorText), name, onChange, required, value }}
        >
          {children}
        </RadioButtonContext>
      </Row>
    </InlineControlGroup>
  );
}
