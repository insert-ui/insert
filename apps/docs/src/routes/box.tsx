import { createFileRoute } from "@tanstack/react-router";
import source from "../../../../packages/react/src/components/box/box.mdx?raw";
import { GuidePage } from "../components/guide-page.tsx";
import { InlineCode, Paragraph } from "../components/prose.tsx";

export const Route = createFileRoute("/box")({
  component: BoxGuide,
  head: () => ({ meta: [{ title: "Box | Insert" }] }),
});

function BoxGuide() {
  return (
    <GuidePage path="/box" source={source}>
      <Paragraph>
        Box sets the space in this panel. The padding is{" "}
        <InlineCode>{'padding={["space50", "space70"]}'}</InlineCode>, so it grows when the window
        is 400px or wider.
      </Paragraph>
    </GuidePage>
  );
}
