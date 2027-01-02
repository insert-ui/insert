import { Button, Heading, ScreenReaderOnly, SkeletonLoader, Stack } from "@insert-ui/react";
import { useState } from "react";

export default function LoadingAHeading() {
  const [loaded, setLoaded] = useState(false);

  return (
    <Stack gap="space60" orientation="vertical">
      <ScreenReaderOnly role="status">
        {loaded ? "Headings loaded" : "Loading headings"}
      </ScreenReaderOnly>
      {loaded ? (
        <Stack gap="space60" orientation="vertical">
          <Heading as="h1" marginBottom="space0" variant="heading10">
            Heading one
          </Heading>
          <Heading as="h2" marginBottom="space0" variant="heading20">
            Heading two
          </Heading>
          <Heading as="h3" marginBottom="space0" variant="heading30">
            Heading three
          </Heading>
          <Heading as="h4" marginBottom="space0" variant="heading40">
            Heading four
          </Heading>
          <Heading as="h5" marginBottom="space0" variant="heading50">
            Heading five
          </Heading>
          <Heading as="h6" marginBottom="space0" variant="heading60">
            Heading six
          </Heading>
        </Stack>
      ) : (
        <Stack aria-hidden gap="space60" orientation="vertical">
          <SkeletonLoader height="sizeSquare120" width="size10" />
          <SkeletonLoader height="sizeSquare90" width="size10" />
          <SkeletonLoader height="sizeSquare80" width="size10" />
          <SkeletonLoader height="sizeSquare70" width="size10" />
          <SkeletonLoader height="sizeSquare60" width="size10" />
          <SkeletonLoader height="sizeSquare60" width="size10" />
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
