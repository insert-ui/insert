"use client";

import type { JSX } from "react";
import { Input as AriaInput } from "react-aria-components/Input";
import { cva } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import type { InputBoxProps } from "../input-box/index.ts";

export type InputElementProps = Omit<
  BoxProps<"input">,
  "as" | "children" | "dangerouslySetInnerHTML" | "type"
> &
  Pick<InputBoxProps, "type" | "variant" | "hasError">;

const styles = /* @__PURE__ */ cva({
  base: {
    _disabled: { cursor: "not-allowed", opacity: 1, WebkitTextFillColor: "currentColor" },
    _placeholder: { fontStyle: "italic" },
    "&::-webkit-datetime-edit": { display: "flex" },
    "&::-webkit-inner-spin-button, &::-webkit-outer-spin-button": {
      display: "none",
      margin: "space0",
    },
    "&:enabled:read-write::-webkit-calendar-picker-indicator": { cursor: "pointer" },
    "&:is([type=date], [type=time]):enabled:read-write": { cursor: "text" },
    '&[hidden]:not([hidden="until-found" i]), &[type="hidden" i]': { display: "none" },
    appearance: "textfield",
    background: "none",
    border: "none",
    borderRadius: "borderRadius20",
    boxShadow: "none",
    color: "inherit",
    fontFamily: "inherit",
    fontSize: "fontSize30",
    fontWeight: "fontWeightMedium",
    lineHeight: "lineHeight20",
    margin: "space0",
    minWidth: "size0",
    padding: "[token(spacings.space30) token(spacings.space40)]",
    width: "[100%]",
  },
  variants: {
    variant: {
      default: {
        _disabled: { color: "colorTextWeaker" },
        _placeholder: { color: "colorTextWeak" },
      },
      inverse: {
        _disabled: { color: "colorTextInverseWeakest" },
        _placeholder: { color: "colorTextInverseWeak" },
        "&:is([type=date], [type=time])": { colorScheme: "[dark]" },
      },
    },
  },
});

const Control = /* @__PURE__ */ styled(Box<typeof AriaInput>, styles);

export function InputElement({
  hasError,
  variant = "default",
  ...props
}: InputElementProps): JSX.Element {
  return (
    <Control
      aria-invalid={hasError}
      aria-readonly={props.readOnly}
      {...props}
      as={AriaInput}
      variant={variant}
    />
  );
}
