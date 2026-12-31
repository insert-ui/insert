import { useLoaderData } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { guides } from "./pages.server.ts";

export const listGuides = createServerFn().handler(() =>
  guides.map(({ slug, title }) => ({ slug, title })),
);

export const getGuide = createServerFn()
  .validator((slug: string) => slug)
  .handler(({ data }) => guides.find(({ slug }) => slug === data));

export function useGuides() {
  return useLoaderData({ from: "__root__" });
}
