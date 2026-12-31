import { astToJSX, parser, RuleType, type MarkdownToJSX } from "markdown-to-jsx/react";
import type { ReactNode } from "react";
import { useGuides } from "../pages.ts";
import { reactPackageUrl } from "../repository.ts";
import { CodeBlock } from "./code-block.tsx";
import { DocsPage } from "./docs-page.tsx";
import { TextAnchor, TextLink } from "./links.tsx";
import { LiveExample, liveExampleSection } from "./live-example.tsx";
import {
  InlineCode,
  Lead,
  ListItem,
  OrderedList,
  PageTitle,
  Paragraph,
  SectionHeading,
  UnorderedList,
} from "./prose.tsx";

function createGuideUrl(slug: string) {
  return `${reactPackageUrl}/src/components/${slug}/${slug}.mdx`;
}

function GuideLink({ children, href, slug }: { children: ReactNode; href: string; slug: string }) {
  const guides = useGuides();
  const url = new URL(href, createGuideUrl(slug));

  const page = guides.find(
    (guide) => createGuideUrl(guide.slug) === `${url.origin}${url.pathname}`,
  );

  return page ? (
    <TextLink hash={url.hash.slice(1)} params={{ slug: page.slug }} to="/$slug">
      {children}
    </TextLink>
  ) : (
    <TextAnchor href={url.href}>{children}</TextAnchor>
  );
}

function createOptions(slug: string) {
  return {
    overrides: {
      a: { component: GuideLink, props: { slug } },
      code: InlineCode,
      h1: PageTitle,
      h2: SectionHeading,
      li: ListItem,
      ol: OrderedList,
      p: Paragraph,
      ul: UnorderedList,
    },
    renderRule: (next, node, _renderChildren, state) =>
      node.type === RuleType.codeBlock ? (
        <CodeBlock code={node.text} key={state.key} language={node.lang} />
      ) : (
        next()
      ),
    wrapper: null,
  } satisfies MarkdownToJSX.Options;
}

function readSections(nodes: Array<MarkdownToJSX.ASTNode>) {
  return nodes.flatMap((node) =>
    node.type === RuleType.heading && node.level <= 2
      ? [{ id: node.id, label: astToJSX(node.children, { wrapper: null }) }]
      : [],
  );
}

export function GuidePage({
  children,
  slug,
  source,
}: {
  children: ReactNode;
  slug: string;
  source: string;
}) {
  const nodes = parser(source);
  const title = nodes.slice(0, 1);
  const lead = nodes.slice(1, 2);
  const body = nodes.slice(2);
  const options = createOptions(slug);

  return (
    <DocsPage
      sections={[
        ...readSections(title),
        ...(children ? [liveExampleSection] : []),
        ...readSections(body),
      ]}
      slug={slug}
    >
      {astToJSX(title, options)}
      {astToJSX(lead, { ...options, overrides: { ...options.overrides, p: Lead } })}
      {children && <LiveExample />}
      {children}
      {astToJSX(body, options)}
    </DocsPage>
  );
}
