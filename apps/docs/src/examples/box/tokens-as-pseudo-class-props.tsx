import { Box } from "@insert-ui/react";

export default function BoxStyleStates() {
  return (
    <Box
      _focusVisible={{ boxShadow: "shadowFocus" }}
      _hover={{
        backgroundColor: "colorBackgroundPrimaryWeakest",
        cursor: "pointer",
        padding: "space30",
      }}
      aria-label="Hover over me! Go to style states"
      as="a"
      backgroundColor="colorBackgroundPrimaryWeak"
      color="colorText"
      display="block"
      href="#style-states"
      padding="space60"
      textDecoration="underline"
      transition="padding 200ms ease-in"
    >
      Hover over me!
    </Box>
  );
}
