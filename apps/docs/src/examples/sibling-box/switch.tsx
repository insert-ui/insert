import { Box, SiblingBox } from "@insert-ui/react";
import { useId } from "react";

export default function Notifications() {
  const id = useId();

  return (
    <>
      <Box
        as="input"
        clipPath="inset(50%)"
        id={id}
        position="absolute"
        role="switch"
        size="sizeSquare60"
        type="checkbox"
      />
      <Box alignItems="center" as="label" display="flex" gap="space30" htmlFor={id}>
        <SiblingBox
          _checkedSibling={{ justifyContent: "flex-end" }}
          _focusSibling={{ outline: "2px solid currentColor", outlineOffset: "3px" }}
          as="span"
          border="2px solid currentColor"
          borderRadius="borderRadiusPill"
          justifyContent="flex-start"
          padding="space10"
          width="sizeSquare110"
        >
          <Box as="span" border="7px solid currentColor" borderRadius="borderRadiusCircle" />
        </SiblingBox>
        Notifications
      </Box>
    </>
  );
}
