"use client";

import type { JSX } from "react";
import TextareaAutosize from "react-textarea-autosize";
import { cva } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { InputBox, type InputBoxProps } from "../input-box/index.ts";

export type TextAreaProps = Omit<
  BoxProps<"textarea">,
  "as" | "height" | "resize" | "size" | "width" | "style"
> &
  Pick<InputBoxProps, "hasError" | "insertAfter" | "insertBefore" | "variant"> & {
    maxRows?: number;
    minRows?: number;
    resize?: "none" | "vertical";
    style?: BoxProps<typeof TextareaAutosize>["style"];
  };

const styles = /* @__PURE__ */ cva({
  base: {
    _disabled: { cursor: "not-allowed", opacity: 1, WebkitTextFillColor: "currentColor" },
    _placeholder: { fontStyle: "italic" },
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    appearance: "none",
    background: "none",
    border: "none",
    borderRadius: "borderRadius30",
    boxShadow: "none",
    color: "inherit",
    display: { base: "block" },
    fontFamily: "inherit",
    fontSize: "fontSize30",
    fontWeight: "fontWeightMedium",
    lineHeight: "lineHeight20",
    minWidth: "size0",
    outline: "none",
    paddingX: "space40",
    paddingY: "space30",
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
        _placeholder: { color: "colorTextInverseWeaker" },
      },
    },
  },
});

const Control = /* @__PURE__ */ styled(Box<typeof TextareaAutosize>, styles);

export function TextArea({
  disabled,
  display,
  hasError,
  hidden,
  insertAfter,
  insertBefore,
  rows = 3,
  minRows = rows,
  maxRows = Math.max(10, minRows),
  readOnly,
  resize = "none",
  variant = "default",
  ...props
}: TextAreaProps): JSX.Element {
  return (
    <Box display={hidden === true ? "none" : (display ?? "contents")}>
      <InputBox
        disabled={disabled}
        hasError={hasError}
        insertAfter={insertAfter}
        insertBefore={insertBefore}
        readOnly={readOnly}
        variant={variant}
      >
        <Control
          as={TextareaAutosize}
          spellCheck
          {...props}
          aria-invalid={hasError ?? props["aria-invalid"]}
          aria-readonly={readOnly ?? props["aria-readonly"]}
          disabled={disabled}
          hidden={hidden}
          maxRows={maxRows}
          minRows={minRows}
          readOnly={readOnly}
          resize={resize === "vertical" ? "vertical" : "none"}
          rows={minRows}
          variant={variant}
        />
      </InputBox>
    </Box>
  );
}
