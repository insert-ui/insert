import type { JSX, ReactElement } from "react";
import { Box, type BoxProps } from "../box/index.ts";
import { Label } from "../label/index.ts";
import { Text } from "../text/index.ts";

export type ProgressBarLabelProps = Omit<
  BoxProps,
  "as" | "children" | "dangerouslySetInnerHTML" | "id"
> & {
  children: string;
  disabled?: boolean;
  element?: string;
  htmlFor: string;
  valueLabel?: string | ReactElement;
};

export function ProgressBarLabel({
  children,
  disabled,
  element = "PROGRESS_BAR_LABEL",
  htmlFor,
  valueLabel,
  ...props
}: ProgressBarLabelProps): JSX.Element {
  return (
    <Label
      data-paste-element={element}
      {...props}
      as="div"
      disabled={disabled}
      id={`${htmlFor}PROGRESS_BAR_LABEL`}
    >
      <Box
        alignItems="flex-end"
        as="span"
        data-paste-element={element + "_WRAPPER"}
        display="flex"
        gap="space20"
        justifyContent="space-between"
      >
        {children}
        {valueLabel && (
          <Text
            aria-hidden
            as="span"
            color={disabled ? "colorTextWeak" : "colorText"}
            data-paste-element={element + "_VALUE_LABEL"}
            fontWeight="fontWeightSemibold"
            textAlign="end"
          >
            {valueLabel}
          </Text>
        )}
      </Box>
    </Label>
  );
}
