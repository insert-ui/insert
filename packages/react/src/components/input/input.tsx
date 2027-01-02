"use client";

import type { JSX } from "react";
import { useObjectRef } from "react-aria/useObjectRef";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box } from "../box/index.ts";
import { InputBox, type InputBoxProps } from "../input-box/index.ts";
import { InputElement, type InputElementProps } from "./input-element.tsx";
import { NumberButtons } from "./number-buttons.tsx";

export type InputVariants = NonNullable<InputBoxProps["variant"]>;

type WithoutStepButtons =
  | { type?: Exclude<InputElementProps["type"], "number"> }
  | { disabled: true }
  | { readOnly: true }
  | { step: "any" };

type StepLabels =
  | { i18nStepDownLabel: string; i18nStepUpLabel: string }
  | (WithoutStepButtons & { i18nStepDownLabel?: never; i18nStepUpLabel?: never });

export type InputProps = InputElementProps &
  Pick<InputBoxProps, "insertAfter" | "insertBefore"> &
  StepLabels;

const FieldDisplay = /* @__PURE__ */ styled(Box<"div">, {
  base: { display: { base: "contents" } },
});

export const Input: (props: InputProps) => JSX.Element = InputField;

export function InputField({
  display,
  frameElement,
  i18nStepDownLabel,
  i18nStepUpLabel,
  insertAfter,
  insertBefore,
  ref,
  type = "text",
  variant = "default",
  ...props
}: InputProps & { frameElement?: string }): JSX.Element {
  const input = useObjectRef(ref);
  const { disabled, hasError, hidden, readOnly, step } = props;

  return (
    <FieldDisplay display={type === "hidden" || hidden ? "none" : display}>
      <InputBox
        data-paste-element={frameElement}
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
    </FieldDisplay>
  );
}
