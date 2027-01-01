import { Button, ScreenReaderOnly, SkeletonLoader, Stack, Text } from "@insert-ui/react";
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
          <Text as="h1" fontSize="fontSize90" fontWeight="fontWeightBold" lineHeight="lineHeight90">
            Heading one
          </Text>
          <Text as="h2" fontSize="fontSize70" fontWeight="fontWeightBold" lineHeight="lineHeight70">
            Heading two
          </Text>
          <Text as="h3" fontSize="fontSize60" fontWeight="fontWeightBold" lineHeight="lineHeight60">
            Heading three
          </Text>
          <Text as="h4" fontSize="fontSize50" fontWeight="fontWeightBold" lineHeight="lineHeight40">
            Heading four
          </Text>
          <Text as="h5" fontSize="fontSize40" fontWeight="fontWeightBold" lineHeight="lineHeight30">
            Heading five
          </Text>
          <Text as="h6" fontSize="fontSize30" fontWeight="fontWeightBold" lineHeight="lineHeight20">
            Heading six
          </Text>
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
