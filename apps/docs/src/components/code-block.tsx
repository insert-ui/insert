import { Box } from "@insert-ui/react";

export function CodeBlock({ code }: { code: string }) {
  return (
    <Box
      _focusVisible={{ boxShadow: "shadowFocus" }}
      as="pre"
      backgroundColor="colorBackgroundWeak"
      borderRadius="borderRadius30"
      fontFamily="fontFamilyCode"
      fontSize="fontSize30"
      fontVariantLigatures="none"
      lineHeight="lineHeight40"
      margin="space0"
      outline="2px solid transparent"
      overflowX="auto"
      padding="space50"
      // Safari does not let keyboard users scroll a region that cannot take focus.
      tabIndex={0}
    >
      <code>{code}</code>
    </Box>
  );
}
