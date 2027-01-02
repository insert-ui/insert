import { Blockquote, BlockquoteContent, BlockquoteCitation, Box } from "@insert-ui/react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Blockquote" });

const passage =
  "With AI-driven products, the design process is no longer just about aesthetics. It’s about designing for the human experience as a whole.";

export const Default = meta.story({
  render: () => (
    <Blockquote url="https://pair.withgoogle.com/guidebook/">
      <BlockquoteContent>{passage}</BlockquoteContent>
      <BlockquoteCitation
        author="Google"
        i18nExternalLinkLabel="(opens in a new tab)"
        source="People + AI Guidebook"
      />
    </Blockquote>
  ),
});

export const WithoutUrl = meta.story({
  render: () => (
    <Blockquote>
      <BlockquoteContent>{passage}</BlockquoteContent>
      <BlockquoteCitation author="Google" source="People + AI Guidebook" />
    </Blockquote>
  ),
});

export const WithoutSource = meta.story({
  render: () => (
    <Blockquote>
      <BlockquoteContent>{passage}</BlockquoteContent>
      <BlockquoteCitation author="Google" />
    </Blockquote>
  ),
});

export const BottomMargin = meta.story({
  render: () => (
    <Box
      borderBottomColor="colorBorder"
      borderBottomStyle="solid"
      borderBottomWidth="borderWidth10"
    >
      <Blockquote>
        <BlockquoteContent>{passage}</BlockquoteContent>
        <BlockquoteCitation author="Google" source="People + AI Guidebook" />
      </Blockquote>
      <Blockquote marginBottom="space0">
        <BlockquoteContent>{passage}</BlockquoteContent>
        <BlockquoteCitation author="Google" source="People + AI Guidebook" />
      </Blockquote>
    </Box>
  ),
});

export const Customized = meta.story({
  render: () => (
    <Blockquote backgroundColor="colorBackgroundWeak" padding="space50">
      <BlockquoteContent fontStyle="italic">{passage}</BlockquoteContent>
      <BlockquoteCitation author="Google" marginTop="space50" source="People + AI Guidebook" />
    </Blockquote>
  ),
});

export const RightToLeft = meta.story({
  render: () => (
    <Blockquote dir="rtl" lang="ar" maxWidth="size30">
      <BlockquoteContent>أصبح بإمكاني متابعة حالة طلبي من الهاتف بسهولة.</BlockquoteContent>
      <BlockquoteCitation author="ليلى" source="استطلاع آراء العملاء" />
    </Blockquote>
  ),
});
