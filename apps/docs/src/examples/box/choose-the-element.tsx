import { Box } from "@insert-ui/react";

export default function ImportSummary() {
  return (
    <Box as="article" backgroundColor="colorBackgroundBody" padding={["space50", "space70"]}>
      Contact import{" "}
      <Box backgroundColor="colorBackgroundSuccessWeakest" display="inline-block" padding="space40">
        12 imported
      </Box>
    </Box>
  );
}
