import { Blockquote, BlockquoteCitation, BlockquoteContent } from "@insert-ui/react";

export default function NameOnlyTheAuthor() {
  return (
    <Blockquote>
      <BlockquoteContent>When you light a candle, you also cast a shadow.</BlockquoteContent>
      <BlockquoteCitation author="Ursula K. Le Guin" />
    </Blockquote>
  );
}
