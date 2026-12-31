import { Box, Spinner } from "@insert-ui/react";

export default function SpinnerSizes() {
  return (
    <Box alignItems="center" display="flex" flexWrap="wrap" gap="space40">
      <Spinner size="sizeIcon05" title="Loading at size 05" />
      <Spinner size="sizeIcon10" title="Loading at size 10" />
      <Spinner size="sizeIcon20" title="Loading at size 20" />
      <Spinner size="sizeIcon30" title="Loading at size 30" />
      <Spinner size="sizeIcon40" title="Loading at size 40" />
      <Spinner size="sizeIcon50" title="Loading at size 50" />
      <Spinner size="sizeIcon60" title="Loading at size 60" />
      <Spinner size="sizeIcon70" title="Loading at size 70" />
      <Spinner size="sizeIcon80" title="Loading at size 80" />
      <Spinner size="sizeIcon90" title="Loading at size 90" />
      <Spinner size="sizeIcon100" title="Loading at size 100" />
      <Spinner size="sizeIcon110" title="Loading at size 110" />
    </Box>
  );
}
