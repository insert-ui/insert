import { Box, SkeletonLoader, Stack } from "@insert-ui/react";
import { useState } from "react";

export default function ChangingTheSkeletonLoaderHeight() {
  const [height, setHeight] = useState(150);

  return (
    <Stack gap="space40" orientation="vertical">
      <Box as="label">
        Height in pixels{" "}
        <input
          max="300"
          min="20"
          onChange={(event) => setHeight(event.currentTarget.valueAsNumber)}
          type="range"
          value={height}
        />{" "}
        {height}
      </Box>
      <SkeletonLoader style={{ height }} />
    </Stack>
  );
}
