import { Box } from "../box/index.ts";
import { Label, type LabelProps } from "../label/index.ts";

export type BaseRadioCheckboxLabelProps = LabelProps & { element?: string };

export function BaseRadioCheckboxLabel({
  children,
  element = "LABEL",
  ...props
}: BaseRadioCheckboxLabelProps) {
  return (
    <Label marginBottom="space0" {...props} data-paste-element={element}>
      <Box as="span" display="flex">
        {children}
      </Box>
    </Label>
  );
}
