import {
  Box,
  Button,
  Paragraph,
  ScreenReaderOnly,
  SkeletonLoader,
  Stack,
  Text,
} from "@insert-ui/react";
import { useState } from "react";

export default function LoadingACard() {
  const [loaded, setLoaded] = useState(false);

  return (
    <Stack gap="space60" orientation="vertical">
      <ScreenReaderOnly role="status">{loaded ? "Card loaded" : "Loading card"}</ScreenReaderOnly>
      <Box
        backgroundColor="colorBackgroundBody"
        borderRadius="borderRadius30"
        boxShadow="shadowBorder"
        maxWidth="size50"
        padding="space60"
      >
        {loaded ? (
          <Stack gap="space80" orientation="vertical">
            <Text
              as="h3"
              fontSize="fontSize90"
              fontWeight="fontWeightBold"
              lineHeight="lineHeight90"
            >
              Impossible
            </Text>
            <Paragraph>
              Impossible is just a big word thrown around by small men who find it easier to live in
              the world they’ve been given than to explore the power they have to change it.
              Impossible is not a fact. It’s an opinion. Impossible is not a declaration. It’s a
              dare. Impossible is potential. Impossible is temporary. Impossible is nothing.
            </Paragraph>
          </Stack>
        ) : (
          <Stack aria-hidden gap="space80" orientation="vertical">
            <SkeletonLoader height="sizeSquare120" width="size10" />
            <Stack gap="space20" orientation="vertical">
              <SkeletonLoader />
              <SkeletonLoader />
              <SkeletonLoader />
              <SkeletonLoader />
              <SkeletonLoader width="size20" />
            </Stack>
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
