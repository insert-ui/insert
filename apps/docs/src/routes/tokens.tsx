import { createFileRoute } from "@tanstack/react-router";
import { DocsPage } from "../components/docs-page.tsx";
import { TextAnchor } from "../components/links.tsx";
import { LiveExample, liveExampleSection } from "../components/live-example.tsx";
import { InlineCode, Lead, PageTitle, Paragraph, SectionHeading } from "../components/prose.tsx";
import { TokenExplorer } from "../components/token-explorer.tsx";
import { reactPackageUrl, repositoryUrl } from "../repository.ts";

export const Route = createFileRoute("/tokens")({
  component: Tokens,
  head: () => ({ meta: [{ title: "Tokens | Insert" }] }),
});

const title = { id: "tokens", label: "Tokens" };

const explorer = { id: "token-explorer", label: "Token explorer" };

const docsTheme = { id: "docs-theme", label: "How the docs customize Insert" };

function Tokens() {
  return (
    <DocsPage sections={[title, liveExampleSection, explorer, docsTheme]}>
      <PageTitle id={title.id}>{title.label}</PageTitle>
      <Lead>
        Find a token by name or value. Switch themes to compare the live example and token previews.
      </Lead>
      <LiveExample />
      <SectionHeading id={explorer.id}>{explorer.label}</SectionHeading>
      <Paragraph>
        Copy a token name to use it in a style prop. Pixel equivalents assume a 16px root font size.
        See <TextAnchor href={`#${docsTheme.id}`}>how the docs customize Insert</TextAnchor> or read
        the <TextAnchor href={`${reactPackageUrl}/README.md#themes`}>theme guide</TextAnchor>.
      </Paragraph>
      <TokenExplorer />
      <SectionHeading id={docsTheme.id}>{docsTheme.label}</SectionHeading>
      <Paragraph>
        The{" "}
        <TextAnchor href={`${repositoryUrl}/blob/main/apps/docs/themes.ts`}>
          docs theme on GitHub
        </TextAnchor>{" "}
        overrides four tokens in Insert’s light theme. Hover over that orange link (
        <InlineCode>colorTextLink</InlineCode>) to see it turn a darker orange (
        <InlineCode>colorTextLinkStrong</InlineCode>). Press Tab until the link has an orange ring (
        <InlineCode>shadowFocus</InlineCode>).
      </Paragraph>
      <Paragraph>
        In the site navigation, <InlineCode>colorBackgroundPrimaryWeakest</InlineCode> gives the
        current page a pale orange background.
      </Paragraph>
      <Paragraph>
        Copy stays blue because the button uses <InlineCode>colorTextPrimary</InlineCode>, which the
        docs leave unchanged. The theme picker controls a separate theme for live examples and token
        previews. You can compare Light, Dark and Forest without changing the rest of the page.
      </Paragraph>
    </DocsPage>
  );
}
