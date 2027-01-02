"use client";

import { type ReactNode, useId } from "react";
import { styled, splitCssProps } from "../../../styled-system/jsx/index.js";
import { Box } from "../box/index.ts";
import { HelpText } from "../help-text/index.ts";
import { Checkbox, type CheckboxFieldProps } from "./checkbox.tsx";

const Panel = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    backgroundColor: { base: "colorBackground" },
    borderRadius: { base: "borderRadius20" },
    padding: { base: "space50" },
  },
});

export type CheckboxDisclaimerProps = CheckboxFieldProps & { errorText?: ReactNode };

export function CheckboxDisclaimer({
  "aria-describedby": description,
  className,
  element = "CHECKBOX_DISCLAIMER",
  errorText,
  hidden,
  style,
  ...props
}: CheckboxDisclaimerProps) {
  const errorId = useId();
  const [styles, attributes] = splitCssProps(props);

  return (
    <Box hidden={hidden}>
      <Panel {...styles} className={className} data-paste-element={element} style={style}>
        <Checkbox
          {...attributes}
          aria-describedby={
            errorText ? [description, errorId].filter(Boolean).join(" ") : description
          }
          hasError={errorText ? true : undefined}
        />
      </Panel>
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
