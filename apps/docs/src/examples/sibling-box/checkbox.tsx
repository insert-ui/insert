import { Box, SiblingBox } from "@insert-ui/react";
import { useId, useState } from "react";

export default function Checkbox() {
  const id = useId();
  const [checked, setChecked] = useState(true);

  return (
    <>
      <Box
        as="input"
        checked={checked}
        clipPath="inset(50%)"
        id={id}
        onChange={(event) => setChecked(event.target.checked)}
        position="absolute"
        size="sizeSquare60"
        type="checkbox"
      />
      <Box alignItems="center" as="label" display="flex" gap="space30" htmlFor={id}>
        <SiblingBox
          _boxChild={{ visibility: "hidden" }}
          _checkedSiblingAndBoxChild={{ visibility: "visible" }}
          _focusSibling={{ outline: "2px solid currentColor", outlineOffset: "3px" }}
          as="span"
          border="2px solid currentColor"
          borderRadius="borderRadius20"
          size="sizeSquare60"
        >
          <span>✓</span>
        </SiblingBox>
        Enable SSL certificate validation
      </Box>
    </>
  );
}
