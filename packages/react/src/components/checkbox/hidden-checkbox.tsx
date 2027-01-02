"use client";

import { useMemo } from "react";
import { mergeRefs } from "react-aria/mergeRefs";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type HiddenCheckboxProps = Omit<BoxProps<"input">, "as" | "children" | "type"> & {
  element?: string;
  indeterminate?: boolean;
};

const Input = /* @__PURE__ */ styled(Box<"input">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    borderWidth: "borderWidth0",
    clipPath: "inset(50%)",
    margin: "space0",
    padding: "space0",
    position: "absolute",
    size: "[1px]",
  },
});

export function HiddenCheckbox({
  element = "HIDDEN_CHECKBOX",
  indeterminate = false,
  onChange,
  ref,
  ...props
}: HiddenCheckboxProps) {
  const inputRef = useMemo(
    () =>
      mergeRefs((node: HTMLInputElement | null) => {
        if (node) {
          node.indeterminate = indeterminate;
        }
      }, ref),
    [indeterminate, ref],
  );

  return (
    <Input
      {...props}
      aria-checked={indeterminate ? "mixed" : props["aria-checked"]}
      as="input"
      data-paste-element={element}
      onChange={(event) => {
        if (indeterminate) {
          event.currentTarget.indeterminate = true;
        }

        onChange?.(event);
      }}
      ref={inputRef}
      type="checkbox"
    />
  );
}
