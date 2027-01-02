"use client";

import { type ReactNode, useId } from "react";
import { Box } from "../box/index.ts";
import { HelpText } from "../help-text/index.ts";
import { CheckboxLayout, type CheckboxFieldProps } from "./checkbox.tsx";

export type CheckboxDisclaimerProps = CheckboxFieldProps & { errorText?: ReactNode };

export function CheckboxDisclaimer({
  "aria-describedby": description,
  element = "CHECKBOX_DISCLAIMER",
  errorText,
  hidden,
  ...props
}: CheckboxDisclaimerProps) {
  const errorId = useId();

  return (
    <Box hidden={hidden}>
      <CheckboxLayout
        {...props}
        {...(errorText ? { hasError: true } : {})}
        aria-describedby={
          errorText ? [description, errorId].filter(Boolean).join(" ") : description
        }
        panelElement={element}
      />
      {errorText && (
        <Box
          data-paste-element={element + "_ERROR_TEXT_WRAPPER"}
          marginInlineStart="space50"
          marginTop="space30"
        >
          <HelpText id={errorId} variant="error">
            {errorText}
          </HelpText>
        </Box>
      )}
    </Box>
  );
}
