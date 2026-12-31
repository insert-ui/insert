import { createFileRoute, notFound } from "@tanstack/react-router";
import { GuidePage } from "../components/guide-page.tsx";
import { InlineCode, Paragraph } from "../components/prose.tsx";
import { getGuide } from "../pages.ts";

export const Route = createFileRoute("/$slug")({
  component: ComponentGuide,
  head: ({ loaderData }) => ({
    meta: [{ title: `${loaderData?.title ?? "Page not found"} | Insert` }],
  }),
  loader: async ({ params }: { params: { slug: string } }) => {
    const guide = await getGuide({ data: params.slug });

    if (!guide) {
      throw notFound();
    }

    return guide;
  },
});

function ComponentGuide() {
  const { slug, source } = Route.useLoaderData();

  const example =
    slug === "box" ? (
      <Paragraph>
        Box sets the space in this panel. The padding is{" "}
        <InlineCode>{'padding={["space50", "space70"]}'}</InlineCode>, so it grows when the window
        is 400px or wider.
      </Paragraph>
    ) : slug === "text" ? (
      <Paragraph>
        Text gives each part of this panel its meaning. The name is an <InlineCode>h3</InlineCode>{" "}
        because it is inside this section. The email link is an <InlineCode>a</InlineCode> with an{" "}
        <InlineCode>href</InlineCode>, so it works with a keyboard.
      </Paragraph>
    ) : null;

  return (
    <GuidePage slug={slug} source={source}>
      {example}
    </GuidePage>
  );
}
