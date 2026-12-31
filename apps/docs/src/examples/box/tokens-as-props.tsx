import { Box } from "@insert-ui/react";

export default function TokensAsProps() {
  return (
    <Box as="article" backgroundColor="colorBackgroundBody" color="colorText" padding="space60">
      Parent box on the hill side{" "}
      <Box backgroundColor="colorBackgroundSuccessWeakest" display="inline-block" padding="space40">
        nested box 1 made out of ticky tacky
      </Box>
      <Box backgroundColor="colorBackgroundPrimaryWeak" display="inline-block" padding="space40">
        Nested box 2 may look the same
      </Box>
    </Box>
  );
}
