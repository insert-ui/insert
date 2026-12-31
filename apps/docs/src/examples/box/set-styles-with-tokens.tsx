import { Box } from "@insert-ui/react";

export default function ImportStatus() {
  return (
    <Box as="article" backgroundColor="colorBackgroundBody" color="colorText" padding="space60">
      Import results{" "}
      <Box backgroundColor="colorBackgroundSuccessWeakest" display="inline-block" padding="space40">
        12 imported
      </Box>
      <Box backgroundColor="colorBackgroundPrimaryWeak" display="inline-block" padding="space40">
        2 pending
      </Box>
    </Box>
  );
}
