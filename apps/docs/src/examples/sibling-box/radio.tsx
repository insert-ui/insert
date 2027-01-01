import { Box, SiblingBox, Stack } from "@insert-ui/react";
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
                size="sizeSquare60"
                type="radio"
                value={label}
              />
              <Box alignItems="center" as="label" display="flex" gap="space30" htmlFor={id}>
                <SiblingBox
                  _boxChild={{ visibility: "hidden" }}
                  _checkedSiblingAndBoxChild={{ visibility: "visible" }}
                  _focusSibling={{ outline: "2px solid currentColor", outlineOffset: "3px" }}
                  as="span"
                  border="2px solid currentColor"
                  borderRadius="borderRadiusCircle"
                  size="sizeSquare60"
                  type="radio"
                >
                  <Box
                    as="span"
                    border="5px solid currentColor"
                    borderRadius="borderRadiusCircle"
                  />
                </SiblingBox>
                {label}
              </Box>
            </Box>
          );
        })}
        <Box id={group}>We recommend at least two weeks.</Box>
      </Stack>
    </Box>
  );
}
