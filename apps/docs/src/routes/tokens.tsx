import { createFileRoute } from "@tanstack/react-router";
import { DocsPage } from "../components/docs-page.tsx";
import { TextAnchor } from "../components/links.tsx";
import { LiveExample, liveExampleSection } from "../components/live-example.tsx";
import { InlineCode, Lead, PageTitle, Paragraph, SectionHeading } from "../components/prose.tsx";
import { TokenTable } from "../components/token-table.tsx";
import { reactPackageUrl } from "../repository.ts";

export const Route = createFileRoute("/tokens")({
  component: Tokens,
  head: () => ({ meta: [{ title: "Tokens | Insert" }] }),
});

const title = { id: "tokens", label: "Tokens" };

const colors = { id: "semantic-colors", label: "Semantic colors" };

function Tokens() {
  return (
    <DocsPage path="/tokens" sections={[title, liveExampleSection, colors]}>
      <PageTitle id={title.id}>{title.label}</PageTitle>
      <Lead>
        Semantic tokens name a color by its purpose. Switch themes to see how the colors change in
        the account panel.
      </Lead>
      <LiveExample />
      <SectionHeading id={colors.id}>{colors.label}</SectionHeading>
      <TokenTable />
      <Paragraph>
        Choose a token by its purpose instead of a fixed color. The text then changes with the
        theme. To add a theme, override tokens with <InlineCode>createTheme</InlineCode>, as the{" "}
        <TextAnchor href={`${reactPackageUrl}/README.md#themes`}>theme guide</TextAnchor> shows.
      </Paragraph>
      <Paragraph>
        See every value in the{" "}
        <TextAnchor href={`${reactPackageUrl}/tokens/light.json`}>light tokens</TextAnchor> and{" "}
        <TextAnchor href={`${reactPackageUrl}/tokens/dark.json`}>dark tokens</TextAnchor>. They come
        from Twilio Paste. Copyright (c) 2019 Twilio Inc. Used under the{" "}
        <TextAnchor href={`${reactPackageUrl}/tokens/LICENSE`}>MIT License</TextAnchor>.
      </Paragraph>
    </DocsPage>
  );
}
