import { Box, InlineCode, Stack, Text } from "@insert-ui/react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Inline Code" });

export const Default = meta.story({
  render: () => <InlineCode>0000001111111122234444444</InlineCode>,
});

const longCode = "000 00 0111111 1122 2344444 44 ".repeat(4).trim();

export const ReallyLongContent = meta.story({
  render: () => (
    <Box maxWidth="size40">
      <InlineCode>{longCode}</InlineCode>
      <Text as="h2" fontSize="fontSize70" lineHeight="lineHeight70">
        This is my heading <InlineCode>{longCode}</InlineCode> it is really really long
      </Text>
    </Box>
  ),
});

const explanation = (
  <>
    If the composite has a single row or column (one-dimensional), the{" "}
    <InlineCode>orientation</InlineCode> value determines which arrow keys can be used to move
    focus.
  </>
);

export const InlineWithText = meta.story({
  render: () => <Text as="span">{explanation}</Text>,
});

export const WithLineHeights = meta.story({
  render: () => (
    <Stack gap="space60" orientation="vertical">
      <Text as="span" lineHeight="lineHeight40">
        {explanation}
      </Text>
      <Text as="span" lineHeight="lineHeight60">
        <InlineCode>{longCode}</InlineCode>
      </Text>
    </Stack>
  ),
});

export const WithTextSizes = meta.story({
  render: () => (
    <Stack gap="space60" orientation="vertical">
      <Text fontSize="fontSize50">{explanation}</Text>
      <Text fontSize="fontSize10">{explanation}</Text>
    </Stack>
  ),
});

export const DisplayingAPIKey = meta.story({
  render: () => (
    <Stack alignItems="start" gap="space30" orientation="vertical">
      <Text fontWeight="fontWeightMedium">API Key</Text>
      <InlineCode>WQC0000001111111122234444444</InlineCode>
    </Stack>
  ),
});

export const WithTruncate = meta.story({
  render: () => (
    <Box maxWidth="size20">
      <InlineCode
        display="block"
        overflow="hidden"
        textOverflow="ellipsis"
        title="Some very long text to truncate"
        whiteSpace="nowrap"
      >
        Some very long text to truncate
      </InlineCode>
    </Box>
  ),
});

export const Customization = meta.story({
  render: () => (
    <InlineCode
      backgroundColor="colorBackgroundErrorWeakest"
      borderColor="colorBorderErrorWeak"
      borderRadius="borderRadius10"
      borderStyle="dotted"
      borderWidth="borderWidth20"
      color="colorTextErrorStronger"
    >
      0000001111111122234444444
    </InlineCode>
  ),
});

export const Links = meta.story({
  render: () => (
    <Stack alignItems="start" gap="space40" orientation="vertical">
      <InlineCode id="string">string</InlineCode>
      <Text as="a" color="colorTextLink" href="#string">
        <InlineCode>string</InlineCode>
      </Text>
      <Text
        as="a"
        color="colorTextLink"
        href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String"
        target="_blank"
      >
        <InlineCode>string</InlineCode> (opens in a new tab)
      </Text>
    </Stack>
  ),
});

export const InParagraph = meta.story({
  render: () => (
    <Box as="aside" backgroundColor="colorBackground" maxWidth="size40" padding="space50">
      <Text as="h2" fontWeight="fontWeightBold">
        Remember!
      </Text>
      <Text as="p">
        Provide the Avatar with an <InlineCode>icon</InlineCode> prop to display{" "}
        <InlineCode>an icon</InlineCode>. You must import the <InlineCode>icon</InlineCode> before
        passing it to the <InlineCode>icon</InlineCode> prop. You must still provide a{" "}
        <InlineCode>name</InlineCode> prop. The icon must be a Paste icon.
      </Text>
    </Box>
  ),
});
