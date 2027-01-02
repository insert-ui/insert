import { BaseRadioCheckboxControl, BaseRadioCheckboxLabelText, Box } from "@insert-ui/react";
import { Checkbox } from "react-aria-components";

export default function Channels() {
  return (
    <Checkbox name="channel" value="sms">
      {({ isSelected }) => (
        <Box as="span" display="flex">
          <BaseRadioCheckboxControl borderRadius="borderRadius20">
            {isSelected ? "✓" : ""}
          </BaseRadioCheckboxControl>
          <BaseRadioCheckboxLabelText>SMS</BaseRadioCheckboxLabelText>
        </Box>
      )}
    </Checkbox>
  );
}
