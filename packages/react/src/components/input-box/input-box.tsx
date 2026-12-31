"use client";

import type { JSX, ReactNode } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { inputBoxStyles } from "./input-box.styles.ts";
import { chevronAppearance, InputBoxContext } from "./input-chevron-wrapper.tsx";
import { Prefix } from "./prefix.tsx";
import { Suffix } from "./suffix.tsx";

export type InputBoxTypes =
  | "date"
  | "email"
  | "hidden"
  | "number"
  | "password"
  | "search"
  | "tel"
  | "text"
  | "time"
  | "url";

export type InputBoxVariant = "default" | "inverse";

export type InputBoxProps = Omit<BoxProps, "as" | "children"> & {
  children: NonNullable<ReactNode>;
  disabled?: boolean;
  hasError?: boolean;
  insertAfter?: ReactNode;
  insertBefore?: ReactNode;
  readOnly?: boolean;
  type?: InputBoxTypes;
  variant?: InputBoxVariant;
};

const Field = /* @__PURE__ */ styled(Box<"div">, inputBoxStyles);

function fieldState({
  disabled,
  hasError,
  readOnly,
  type,
}: Pick<InputBoxProps, "disabled" | "hasError" | "readOnly" | "type">) {
  if (type === "hidden") {
    return "hidden";
  }

  if (disabled) {
    return "disabled";
  }

  if (readOnly) {
    return "readOnly";
  }

  return hasError ? "error" : "default";
}

function hasAffix(content: ReactNode): content is NonNullable<ReactNode> {
  return content != null && typeof content !== "boolean" && content !== "";
}

export function InputBox(props: InputBoxProps): JSX.Element {
  const {
    children,
    disabled = false,
    hasError,
    insertAfter,
    insertBefore,
    readOnly = false,
    type,
    variant = "default",
    ...rest
  } = props;

  return (
    <InputBoxContext value={chevronAppearance(variant, disabled, readOnly)}>
      <Field {...rest} state={fieldState({ disabled, hasError, readOnly, type })} variant={variant}>
        {hasAffix(insertBefore) && (
          <Prefix disabled={disabled} variant={variant}>
            {insertBefore}
          </Prefix>
        )}
        {children}
        {hasAffix(insertAfter) && (
          <Suffix disabled={disabled} variant={variant}>
            {insertAfter}
          </Suffix>
        )}
      </Field>
    </InputBoxContext>
  );
}
