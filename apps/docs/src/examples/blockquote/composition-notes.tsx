import { Blockquote, BlockquoteCitation, BlockquoteContent, Paragraph } from "@insert-ui/react";

export default function CompositionNotes() {
  return (
    <>
      <Paragraph>
        Avoid being too heavy-handed with communicating how a feature has been built or changed with
        AI since introducing new interaction patterns and unnecessary messaging can distract from
        the customer’s goals.
      </Paragraph>
      <Blockquote url="https://pair.withgoogle.com/guidebook/">
        <BlockquoteContent>
          With AI-driven products, there can be a temptation to communicate the “newness” or “magic”
          of the system’s predictions through its UI metaphors. However, unfamiliar UI touchpoints
          can make it harder for users to learn to use your system, potentially leading to degraded
          understanding of, or trust in, your product…Instead, anchor new users with familiar UI
          patterns and features.
        </BlockquoteContent>
        <BlockquoteCitation
          author="Google"
          i18nExternalLinkLabel="(opens in a new tab)"
          source="People + AI Guidebook"
        />
      </Blockquote>
      <Paragraph marginBottom="space0">
        With AI features, there’s also a higher chance for things to go wrong.
      </Paragraph>
    </>
  );
}
