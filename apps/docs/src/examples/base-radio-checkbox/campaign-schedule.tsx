import {
  BaseRadioCheckboxControl,
  BaseRadioCheckboxLabel,
  BaseRadioCheckboxLabelText,
  Box,
  Stack,
} from "@insert-ui/react";
import { useId } from "react";

export default function Campaign() {
  const group = useId();

  return (
    <Box aria-describedby={group} as="fieldset" border="none" margin="space0" padding="space0">
      <legend>When should your campaign run?</legend>
      <Stack gap="space30" marginTop="space30" orientation="vertical">
        {["Run my ads as ongoing", "Set a start and end date"].map((label, index) => {
          const id = group + index;

          return (
            <Box key={id}>
              <Box
                as="input"
                clipPath="inset(50%)"
                id={id}
                name={group}
                position="absolute"
                type="radio"
                value={label}
              />
              <BaseRadioCheckboxLabel htmlFor={id}>
                <BaseRadioCheckboxControl
                  _boxChild={{ visibility: "hidden" }}
                  _checkedSiblingAndBoxChild={{ visibility: "visible" }}
                  borderRadius="borderRadiusCircle"
                  type="radio"
                >
                  <Box
                    as="span"
                    border="5px solid currentColor"
                    borderRadius="borderRadiusCircle"
                  />
                </BaseRadioCheckboxControl>
                <BaseRadioCheckboxLabelText>{label}</BaseRadioCheckboxLabelText>
              </BaseRadioCheckboxLabel>
            </Box>
          );
        })}
        <Box id={group}>We recommend at least two weeks.</Box>
      </Stack>
    </Box>
  );
}
