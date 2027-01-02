import { Box } from "@insert-ui/react";

export default function SideModalExample() {
  return (
    <Box as="figure" display="flex" flexDirection="column" margin="space0">
      <Box
        alt="A side panel shows the complete event history without moving the main page."
        as="img"
        minWidth="size0"
        src="/timeline/timeline-infinite.png"
      />
    </Box>
  );
}
