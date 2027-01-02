import { astToJSX, parser, RuleType, type MarkdownToJSX } from "markdown-to-jsx/react";
import { Fragment, Suspense, type ComponentType, type ReactNode } from "react";
import { type ThemeName, useExampleTheme } from "../example-theme.ts";
import { examplePath } from "../guides.ts";
import { useGuides } from "../pages.ts";
import { reactPackageUrl } from "../repository.ts";
import { CodeBlock } from "./code-block.tsx";
import { DocsPage } from "./docs-page.tsx";
import { TextAnchor, TextLink } from "./links.tsx";
import { examples } from "../examples.tsx";
import { ExampleThemePicker } from "./example-frame.tsx";
import {
  InlineCode,
  Lead,
  ListItem,
  OrderedList,
  PageTitle,
  Paragraph,
  SectionHeading,
  SubtopicHeading,
  TopicHeading,
  UnorderedList,
} from "./prose.tsx";

function createGuideUrl(slug: string) {
  return `${reactPackageUrl}/src/components/${slug}/${slug}.mdx`;
}

function GuideLink({
  children,
  href,
  slug,
}: {
  children: NonNullable<ReactNode>;
  href: string;
  slug: string;
}) {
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

function GuideExample({
  Example,
  section,
}: {
  Example: ComponentType<{ section: string; theme: ThemeName }>;
  section: string;
}) {
  const { theme } = useExampleTheme();

  return (
    <Suspense>
      <Example section={section} theme={theme} />
    </Suspense>
  );
}

function createOptions(slug: string, body: Array<MarkdownToJSX.ASTNode>) {
  function exampleFor(node: MarkdownToJSX.ASTNode) {
    if (node.type === RuleType.heading && (node.level === 2 || node.level === 3)) {
      return examples.get(examplePath(slug, node.id));
    }
  }

  const firstExample = body.find(exampleFor);

  return {
    disableParsingRawHTML: true,
    overrides: {
      a: { component: GuideLink, props: { slug } },
      code: InlineCode,
      h1: PageTitle,
      h2: SectionHeading,
      h3: TopicHeading,
      h4: SubtopicHeading,
      li: ListItem,
      ol: OrderedList,
      p: Paragraph,
      ul: UnorderedList,
    },
    renderRule: (next, node, _renderChildren, state) => {
      if (node.type === RuleType.codeBlock) {
        return <CodeBlock code={node.text} key={state.key} language={node.lang} />;
      }

      if (node.type === RuleType.heading) {
        const Example = exampleFor(node);

        if (Example) {
          return (
            <Fragment key={state.key}>
              {next()}
              {node === firstExample && <ExampleThemePicker as="p" label="Example theme" />}
              <GuideExample Example={Example} section={node.id} />
            </Fragment>
          );
        }
      }

      return next();
    },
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

export function GuidePage({ slug, source }: { slug: string; source: string }) {
  const nodes = parser(source, { disableParsingRawHTML: true });
  const title = nodes.slice(0, 1);
  const lead = nodes.slice(1, 2);
  const body = nodes.slice(2);
  const options = createOptions(slug, body);

  return (
    <DocsPage sections={readSections(nodes)} slug={slug}>
      {astToJSX(title, options)}
      {astToJSX(lead, { ...options, overrides: { ...options.overrides, p: Lead } })}
      {astToJSX(body, options)}
    </DocsPage>
  );
}
