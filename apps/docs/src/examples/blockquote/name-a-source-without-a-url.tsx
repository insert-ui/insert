import { Blockquote, BlockquoteCitation, BlockquoteContent } from "@insert-ui/react";

export default function NameASourceWithoutAUrl() {
  return (
    <Blockquote>
      <BlockquoteContent>
        If I must die <br />
        let it bring hope <br />
        let it be a tale
      </BlockquoteContent>
      <BlockquoteCitation author="Rafaat Alareer" source="If I Must Die" />
    </Blockquote>
  );
}
