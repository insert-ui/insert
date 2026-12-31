import { createFileRoute, notFound } from "@tanstack/react-router";
import { GuidePage } from "../components/guide-page.tsx";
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

  return <GuidePage key={slug} slug={slug} source={source} />;
}
