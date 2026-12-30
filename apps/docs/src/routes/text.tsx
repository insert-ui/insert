import { createFileRoute } from "@tanstack/react-router";
import source from "../../../../packages/react/src/components/text/text.mdx?raw";
import { GuidePage } from "../components/guide-page.tsx";
import { InlineCode, Paragraph } from "../components/prose.tsx";

export const Route = createFileRoute("/text")({
  component: TextGuide,
  head: () => ({ meta: [{ title: "Text | Insert" }] }),
});

function TextGuide() {
  return (
    <GuidePage path="/text" source={source}>
      <Paragraph>
        Text gives each part of this panel its meaning. The name is an <InlineCode>h3</InlineCode>{" "}
        because it is inside this section. The email link is an <InlineCode>a</InlineCode> with an{" "}
        <InlineCode>href</InlineCode>, so it works with a keyboard.
      </Paragraph>
    </GuidePage>
  );
}
