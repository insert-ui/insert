import { Button, Icon, ScreenReaderOnly, SkeletonLoader, Stack } from "@insert-ui/react";
import IconCalendar from "@tabler/icons-react/icons/IconCalendar";
import { useState } from "react";

export default function LoadingAnIcon() {
  const [loaded, setLoaded] = useState(false);

  return (
    <Stack gap="space60" orientation="vertical">
      <ScreenReaderOnly role="status">
        {loaded ? "Calendar icon loaded" : "Loading calendar icon"}
      </ScreenReaderOnly>
      {loaded ? (
        <Icon icon={IconCalendar} title="Calendar icon" />
      ) : (
        <SkeletonLoader aria-hidden size="sizeIcon30" />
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
