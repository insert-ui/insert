import { Box } from "../box/index.ts";
import { LabelLayout, type LabelProps } from "../label/label.tsx";

export type BaseRadioCheckboxLabelProps = LabelProps & { element?: string };

export function BaseRadioCheckboxLabel({
  children,
  element = "LABEL",
  ...props
}: BaseRadioCheckboxLabelProps) {
  return (
    <LabelLayout {...props} data-paste-element={element} spacing="inline">
      <Box as="span" display="flex">
        {children}
      </Box>
    </LabelLayout>
  );
}
