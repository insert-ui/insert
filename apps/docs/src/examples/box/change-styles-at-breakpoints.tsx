import { Box } from "@insert-ui/react";

export default function ProjectSteps() {
  return (
    <Box
      as="ol"
      display="grid"
      gap={["space20", "space50", null, "space70"]}
      gridTemplateColumns={["1fr", "1fr 1fr", null, "repeat(4, 1fr)"]}
      listStylePosition="inside"
      margin="space0"
      padding="space0"
    >
      <Box as="li">Plan</Box>
      <Box as="li">Build</Box>
      <Box as="li">Test</Box>
      <Box as="li">Release</Box>
    </Box>
  );
}
