import { Box, Button, Paragraph, ScreenReaderOnly, SkeletonLoader, Stack } from "@insert-ui/react";
import { useState } from "react";

export default function LoadingAParagraph() {
  const [loaded, setLoaded] = useState(false);

  return (
    <Stack gap="space60" orientation="vertical">
      <ScreenReaderOnly role="status">
        {loaded ? "Paragraph loaded" : "Loading paragraph"}
      </ScreenReaderOnly>
      <Box maxWidth="size50">
        {loaded ? (
          <Paragraph>
            Impossible is just a big word thrown around by small men who find it easier to live in
            the world they’ve been given than to explore the power they have to change it.
            Impossible is not a fact. It’s an opinion. Impossible is not a declaration. It’s a dare.
            Impossible is potential. Impossible is temporary. Impossible is nothing.
          </Paragraph>
        ) : (
          <Stack aria-hidden gap="space20" orientation="vertical">
            <SkeletonLoader />
            <SkeletonLoader />
            <SkeletonLoader />
            <SkeletonLoader />
            <SkeletonLoader width="size10" />
          </Stack>
        )}
      </Box>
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
