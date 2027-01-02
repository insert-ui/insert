import { Blockquote, BlockquoteCitation, BlockquoteContent } from "@insert-ui/react";

export default function LinkToTheSource() {
  return (
    <Blockquote url="https://pair.withgoogle.com/guidebook/">
      <BlockquoteContent>
        With AI-driven products, the design process is no longer just about aesthetics. It’s about
        designing for the human experience as a whole.
      </BlockquoteContent>
      <BlockquoteCitation
        author="Google"
        i18nExternalLinkLabel="(opens in a new tab)"
        source="People + AI Guidebook"
      />
    </Blockquote>
  );
}
