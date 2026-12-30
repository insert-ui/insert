import { astToJSX, parser, RuleType, type MarkdownToJSX } from "markdown-to-jsx/react";
import type { ReactNode } from "react";
import { pages, type PagePath } from "../pages.ts";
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

function createGuideUrl(path: PagePath) {
  const name = path.slice(1);

  return `${reactPackageUrl}/src/components/${name}/${name}.mdx`;
}

function GuideLink({
  children,
  href,
  path,
}: {
  children: ReactNode;
  href: string;
  path: PagePath;
}) {
  const url = new URL(href, createGuideUrl(path));
  const page = pages.find(({ to }) => createGuideUrl(to) === `${url.origin}${url.pathname}`);

  return page ? (
    <TextLink hash={url.hash.slice(1)} to={page.to}>
      {children}
    </TextLink>
  ) : (
    <TextAnchor href={url.href}>{children}</TextAnchor>
  );
}

function createOptions(path: PagePath) {
  return {
    overrides: {
      a: { component: GuideLink, props: { path } },
      code: InlineCode,
      h1: PageTitle,
      h2: SectionHeading,
      li: ListItem,
      ol: OrderedList,
      p: Paragraph,
      ul: UnorderedList,
    },
    renderRule: (next, node, _renderChildren, state) =>
      node.type === RuleType.codeBlock ? <CodeBlock code={node.text} key={state.key} /> : next(),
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
  path,
  source,
}: {
  children: ReactNode;
  path: PagePath;
  source: string;
}) {
  const nodes = parser(source);
  const title = nodes.slice(0, 1);
  const lead = nodes.slice(1, 2);
  const body = nodes.slice(2);
  const options = createOptions(path);

  return (
    <DocsPage
      path={path}
      sections={[...readSections(title), liveExampleSection, ...readSections(body)]}
    >
      {astToJSX(title, options)}
      {astToJSX(lead, { ...options, overrides: { ...options.overrides, p: Lead } })}
      <LiveExample />
      {children}
      {astToJSX(body, options)}
    </DocsPage>
  );
}
