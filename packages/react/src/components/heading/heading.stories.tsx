import { Box, Heading, Stack } from "@insert-ui/react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Heading" });

export const Variants = meta.story({
  render: () => (
    <>
      <Heading as="h1" variant="heading10">
        I am a Very Large Heading
      </Heading>
      <Heading as="h2" variant="heading20">
        I am a Very Large Heading
      </Heading>
      <Heading as="h3" variant="heading30">
        I am a Very Large Heading
      </Heading>
      <Heading as="h4" variant="heading40">
        I am a Very Large Heading
      </Heading>
      <Heading as="h5" variant="heading50">
        I am a Very Large Heading
      </Heading>
      <Heading as="h6" variant="heading60">
        I am a Very Large Heading
      </Heading>
    </>
  ),
});

export const NoBottomMargin = meta.story({
  render: () => (
    <Stack gap="space60" orientation="vertical">
      {(
        ["heading10", "heading20", "heading30", "heading40", "heading50", "heading60"] as const
      ).map((variant) => (
        <Box
          as="article"
          backgroundColor="colorBackgroundWeakest"
          borderColor="colorBorderWeaker"
          borderRadius="borderRadius30"
          borderStyle="solid"
          borderWidth="borderWidth10"
          key={variant}
          padding="space100"
        >
          <Heading as="h2" marginBottom="space0" variant={variant}>
            I am a Very Large Heading
          </Heading>
        </Box>
      ))}
    </Stack>
  ),
});

export const CustomHeading = meta.story({
  render: () => (
    <Stack gap="space60" orientation="vertical">
      <Heading as="h1" variant="heading10">
        Default heading
      </Heading>
      <Heading
        as="h2"
        backgroundColor="colorBackgroundPrimaryWeakest"
        color="colorTextErrorStrong"
        padding="space40"
        textDecoration="underline"
        variant="heading10"
      >
        Customized heading
      </Heading>
      <Heading
        as="h2"
        backgroundColor="colorBackgroundPrimaryWeakest"
        color="colorTextLinkStrong"
        padding="space40"
        variant="heading20"
      >
        Customized heading variant
      </Heading>
      <Heading
        as="h2"
        backgroundColor="colorBackground"
        color="colorTextLinkStrong"
        padding="space60"
        variant="heading10"
      >
        Customized element heading
      </Heading>
      <Heading
        as="h2"
        backgroundColor="colorBackground"
        color="colorTextErrorStrong"
        padding="space60"
        textDecoration="underline"
        variant="heading20"
      >
        Customized element heading variant
      </Heading>
    </Stack>
  ),
});

export const LongTranslation = meta.story({
  render: () => (
    <Heading as="h2" lang="de" maxWidth="size30" overflowWrap="anywhere" variant="heading10">
      Benachrichtigungseinstellungen für internationale Nachrichten
    </Heading>
  ),
});
