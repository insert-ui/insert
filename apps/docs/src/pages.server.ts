import { collectGuides } from "./guides.ts";

export const guides = collectGuides(
  import.meta.glob<string>("../../../packages/react/src/components/*/*.mdx", {
    eager: true,
    import: "default",
    query: "?raw",
  }),
);
