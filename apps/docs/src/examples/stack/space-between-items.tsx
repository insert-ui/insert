import { Box, Stack } from "@insert-ui/react";

export default function Squares() {
  return (
    <Stack gap="space60" orientation="horizontal">
      <Box backgroundColor="colorBackgroundStrong" size="sizeSquare150" />
      <Box backgroundColor="colorBackgroundStrong" size="sizeSquare150" />
      <Box backgroundColor="colorBackgroundStrong" size="sizeSquare150" />
    </Stack>
  );
}
