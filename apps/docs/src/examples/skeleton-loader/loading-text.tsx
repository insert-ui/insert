import { Button, ScreenReaderOnly, SkeletonLoader, Stack, Text } from "@insert-ui/react";
import { useState } from "react";

export default function LoadingText() {
  const [loaded, setLoaded] = useState(false);

  return (
    <Stack gap="space60" orientation="vertical">
      <ScreenReaderOnly role="status">{loaded ? "Text loaded" : "Loading text"}</ScreenReaderOnly>
      {loaded ? (
        <Text as="span">Single line of text</Text>
      ) : (
        <SkeletonLoader aria-hidden width="size10" />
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
