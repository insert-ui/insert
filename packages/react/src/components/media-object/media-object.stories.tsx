import { Box, MediaBody, MediaFigure, MediaObject, Stack, Text } from "@insert-ui/react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Media Object" });

export const Default = meta.story({
  render: () => (
    <MediaObject>
      <MediaFigure>
        <Box as="span" backgroundColor="colorBackgroundSuccess" size={["sizeIcon50", "size10"]} />
      </MediaFigure>
      <MediaBody>We&apos;ve enabled new security options for your account.</MediaBody>
    </MediaObject>
  ),
});

export const DoubleFigure = meta.story({
  render: () => (
    <MediaObject marginBottom="space40" marginTop="space40">
      <MediaFigure spacing="space20">
        <Box as="span" backgroundColor="colorBackgroundSuccess" size={["sizeIcon50", "size10"]} />
      </MediaFigure>
      <MediaBody>
        Please update your billing information or we&apos;ll suspend your account on March 2.
      </MediaBody>
      <MediaFigure align="end" spacing="space20">
        <Box as="span" backgroundColor="colorBackgroundSuccess" size={["sizeIcon50", "size10"]} />
      </MediaFigure>
    </MediaObject>
  ),
});

const address = "http://www.extremelylongurlthatmightbreakthelayout.com";

export const ConstrainedWidth = meta.story({
  render: () => (
    <Box maxWidth="size60">
      <MediaObject as="div" verticalAlign="center">
        <MediaFigure as="div" spacing="space100">
          <Box backgroundColor="colorBackgroundSuccess" size={["sizeIcon80", "size20"]} />
        </MediaFigure>
        <MediaBody as="div">
          <Text as="p">You can now set up your contact preferences on your dashboard.</Text>
          <Text
            as="p"
            overflow="hidden"
            textOverflow="ellipsis"
            title={address}
            whiteSpace="nowrap"
          >
            {address}
          </Text>
        </MediaBody>
        <MediaFigure align="end" as="div" spacing="space70">
          <Box backgroundColor="colorBackgroundSuccess" size={["sizeIcon50", "size10"]} />
        </MediaFigure>
      </MediaObject>
    </Box>
  ),
});

export const Customized = meta.story({
  render: () => (
    <Stack gap="space60" orientation="vertical">
      <MediaObject verticalAlign="center">
        <MediaFigure spacing="space40">AB</MediaFigure>
        <MediaBody>We&apos;ve enabled new security options for your account.</MediaBody>
        <MediaFigure align="end" spacing="space40">
          1h
        </MediaFigure>
      </MediaObject>
      <MediaObject backgroundColor="colorBackground" padding="space30" verticalAlign="center">
        <MediaFigure
          backgroundColor="colorBackgroundSuccessWeakest"
          padding="space30"
          spacing="space40"
        >
          AB
        </MediaFigure>
        <MediaBody backgroundColor="colorBackgroundPrimaryWeaker">
          You can now set up your contact preferences on your dashboard.
        </MediaBody>
        <MediaFigure
          align="end"
          backgroundColor="colorBackgroundSuccessWeakest"
          padding="space30"
          spacing="space40"
        >
          2h
        </MediaFigure>
      </MediaObject>
      <MediaObject
        backgroundColor="colorBackgroundPrimaryWeakest"
        borderRadius="borderRadius30"
        padding="space60"
        verticalAlign="center"
      >
        <MediaFigure
          backgroundColor="colorBackgroundPrimary"
          borderRadius="borderRadius30"
          color="colorTextInverse"
          padding="space60"
          spacing="space40"
        >
          AB
        </MediaFigure>
        <MediaBody backgroundColor="colorBackground" padding="space30">
          Please update your billing information or we&apos;ll suspend your account on March 2.
        </MediaBody>
        <MediaFigure
          align="end"
          backgroundColor="colorBackgroundStrong"
          padding="space30"
          spacing="space40"
        >
          3h
        </MediaFigure>
      </MediaObject>
    </Stack>
  ),
});

export const NestedReplies = meta.story({
  render: () => (
    <MediaObject dir="rtl" lang="ar" maxWidth="size30">
      <MediaFigure spacing="space40">س</MediaFigure>
      <MediaBody>
        هل هذا هو العنوان؟
        <MediaObject marginTop="space40">
          <MediaFigure spacing="space20">م</MediaFigure>
          <MediaBody>
            <bdi>{address}</bdi>
          </MediaBody>
        </MediaObject>
      </MediaBody>
    </MediaObject>
  ),
});
