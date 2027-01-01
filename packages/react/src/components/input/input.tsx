"use client";

import type { JSX } from "react";
import { useObjectRef } from "react-aria/useObjectRef";
import { Box } from "../box/index.ts";
import { InputBox, type InputBoxProps } from "../input-box/index.ts";
import { InputElement, type InputElementProps } from "./input-element.tsx";
import { NumberButtons } from "./number-buttons.tsx";

export type InputVariants = NonNullable<InputBoxProps["variant"]>;

export type InputProps = InputElementProps &
  Pick<InputBoxProps, "insertAfter" | "insertBefore"> & {
    i18nStepDownLabel?: string;
    i18nStepUpLabel?: string;
  };

export function Input({
  display,
  i18nStepDownLabel,
  i18nStepUpLabel,
  insertAfter,
  insertBefore,
  ref,
  type = "text",
  variant = "default",
  ...props
}: InputProps): JSX.Element {
  const input = useObjectRef(ref);
  const { disabled, hasError, hidden, readOnly, step } = props;

  return (
    <Box display={type === "hidden" || hidden === true ? "none" : (display ?? "contents")}>
      <InputBox
        disabled={disabled}
        hasError={hasError}
        insertAfter={insertAfter}
        insertBefore={insertBefore}
        readOnly={readOnly}
        type={type}
        variant={variant}
      >
        <InputElement outline="none" {...props} ref={input} type={type} variant={variant} />
        {type === "number" && !disabled && !readOnly && String(step).toLowerCase() !== "any" && (
          <NumberButtons
            i18nStepDownLabel={i18nStepDownLabel}
            i18nStepUpLabel={i18nStepUpLabel}
            input={input}
            variant={variant}
          />
        )}
      </InputBox>
    </Box>
  );
}
