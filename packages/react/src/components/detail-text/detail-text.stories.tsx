import { Box, DetailText, Text } from "@insert-ui/react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Detail Text" });

export const Default = meta.story({
  render: () => (
    <Box as="figure" margin="space0">
      <Box backgroundColor="colorBackgroundStrong" height="size10" width="size10" />
      <DetailText as="figcaption">This is sample detail text.</DetailText>
    </Box>
  ),
});

export const NoMargin = meta.story({
  render: () => (
    <>
      <Box backgroundColor="colorBackgroundStrong" height="size10" width="size10" />
      <DetailText marginTop="space0">This is sample detail text with no margin.</DetailText>
    </>
  ),
});

export const Customized = meta.story({
  render: () => (
    <>
      <Box backgroundColor="colorBackgroundStrong" height="size10" width="size10" />
      <DetailText color="colorTextNew" marginTop="space60">
        This is customized detail text.
      </DetailText>
    </>
  ),
});

export const TranslatedMetadata = meta.story({
  render: () => (
    <Box alignItems="baseline" display="flex" gap="space40" lang="de" maxWidth="size30">
      <Text as="strong">Rechnung</Text>
      <DetailText marginTop="space0">
        Zuletzt aktualisiert am Donnerstag, dem 12. September um 14 Uhr
      </DetailText>
    </Box>
  ),
});
