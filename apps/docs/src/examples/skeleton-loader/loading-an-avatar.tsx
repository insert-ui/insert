import { Avatar, Button, ScreenReaderOnly, SkeletonLoader, Stack } from "@insert-ui/react";
import { useState } from "react";

export default function LoadingAnAvatar() {
  const [loaded, setLoaded] = useState(false);

  return (
    <Stack gap="space60" orientation="vertical">
      <ScreenReaderOnly role="status">
        {loaded ? "Avatar loaded" : "Loading avatar"}
      </ScreenReaderOnly>
      {loaded ? (
        <Avatar aria-label="Paste Engineer" name="Paste Engineer" role="img" size="sizeIcon70" />
      ) : (
        <SkeletonLoader aria-hidden borderRadius="borderRadiusCircle" size="sizeIcon70" />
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
