import { Box, Button, ScreenReaderOnly, SkeletonLoader, Stack, Text } from "@insert-ui/react";
import { useState } from "react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Skeleton Loader" });

export const Default = meta.story({ render: () => <SkeletonLoader /> });

export const Geometry = meta.story({
  render: () => (
    <Stack gap="space60" orientation="vertical">
      <SkeletonLoader height="sizeSquare120" width="size20" />
      <Stack gap="space40" orientation="horizontal">
        <SkeletonLoader borderRadius="borderRadiusCircle" size="sizeIcon70" />
        <SkeletonLoader size="sizeIcon30" />
        <SkeletonLoader height="sizeBase90" width="size10" />
      </Stack>
      <SkeletonLoader borderTopRightRadius="borderRadius0" width={["size10", "size20", "size30"]} />
    </Stack>
  ),
});

export const Customization = meta.story({
  render: () => (
    <Stack gap="space50" orientation="vertical">
      <Text as="h2">Customized Skeleton</Text>
      <SkeletonLoader backgroundColor="colorBackgroundBrandHighlight" margin="space100" />
      <Text as="h2">Custom Skeleton</Text>
      <SkeletonLoader backgroundColor="colorBackgroundBrand" padding="space80" />
    </Stack>
  ),
});

function Thumbnail() {
  const [loaded, setLoaded] = useState(false);

  return (
    <Stack gap="space60" orientation="vertical">
      <ScreenReaderOnly role="status">
        {loaded ? "Profile loaded" : "Loading profile"}
      </ScreenReaderOnly>
      {loaded ? (
        <Stack gap="space20" orientation="vertical">
          <Box
            alt="Insert"
            as="img"
            size="sizeIcon110"
            src={new URL("../../../../../assets/icon.svg", import.meta.url).href}
          />
          <Text>Insert</Text>
        </Stack>
      ) : (
        <Stack aria-hidden gap="space20" orientation="vertical">
          <SkeletonLoader borderRadius="borderRadius0" size="sizeIcon110" />
          <SkeletonLoader width="size10" />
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

export const ThumbnailLoading = meta.story({ render: () => <Thumbnail /> });
