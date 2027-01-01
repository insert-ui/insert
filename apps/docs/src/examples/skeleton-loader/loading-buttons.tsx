import { Button, ScreenReaderOnly, SkeletonLoader, Stack } from "@insert-ui/react";
import { useState } from "react";

export default function LoadingButtons() {
  const [loaded, setLoaded] = useState(false);

  return (
    <Stack gap="space60" orientation="vertical">
      <ScreenReaderOnly role="status">
        {loaded ? "Buttons loaded" : "Loading buttons"}
      </ScreenReaderOnly>
      {loaded ? (
        <Stack gap="space40" orientation="horizontal">
          <Button variant="primary">Button one</Button>
          <Button variant="secondary">Button two</Button>
          <Button variant="secondary">Button three</Button>
        </Stack>
      ) : (
        <Stack aria-hidden gap="space40" orientation="horizontal">
          <SkeletonLoader height="sizeBase90" width="size10" />
          <SkeletonLoader height="sizeBase90" width="size10" />
          <SkeletonLoader height="sizeBase90" width="size10" />
        </Stack>
      )}
      <Stack gap="space60" orientation="horizontal">
        <Button onPress={() => setLoaded(true)} size="small" variant="secondary">
          Load content
        </Button>
        <Button onPress={() => setLoaded(false)} size="small" variant="secondary">
          Reset
        </Button>
      </Stack>
    </Stack>
  );
}
