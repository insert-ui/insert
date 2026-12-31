import { createFileRoute } from "@tanstack/react-router";
import { DocsPage } from "../components/docs-page.tsx";
import { TextAnchor } from "../components/links.tsx";
import { LiveExample, liveExampleSection } from "../components/live-example.tsx";
import { Lead, PageTitle, Paragraph, SectionHeading } from "../components/prose.tsx";
import { TokenExplorer } from "../components/token-explorer.tsx";
import { reactPackageUrl } from "../repository.ts";

export const Route = createFileRoute("/tokens")({
  component: Tokens,
  head: () => ({ meta: [{ title: "Tokens | Insert" }] }),
});

const title = { id: "tokens", label: "Tokens" };

const explorer = { id: "token-explorer", label: "Token explorer" };

function Tokens() {
  return (
    <DocsPage sections={[title, liveExampleSection, explorer]}>
      <PageTitle id={title.id}>{title.label}</PageTitle>
      <Lead>
        Find a token by name or value. Switch themes to compare the live example and token previews.
      </Lead>
      <LiveExample />
      <SectionHeading id={explorer.id}>{explorer.label}</SectionHeading>
      <Paragraph>
        Copy a token name to use it in a style prop. Pixel equivalents assume a 16px root font size.
        To customize values, see the{" "}
        <TextAnchor href={`${reactPackageUrl}/README.md#themes`}>theme guide</TextAnchor>.
      </Paragraph>
      <TokenExplorer />
    </DocsPage>
  );
}
