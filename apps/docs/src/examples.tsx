import { lazy, type ComponentType } from "react";
import { ExampleFrame } from "./components/example-frame.tsx";

const demos = import.meta.glob<ComponentType>("./examples/*/*.tsx", { import: "default" });

const sources = import.meta.glob<string>("./examples/*/*.tsx", {
  import: "default",
  query: "?raw",
});

export const examples = new Map(
  Object.entries(demos).map(([path, loadDemo]) => {
    const loadSource = sources[path];

    if (!loadSource) {
      throw new Error(`Missing example source for ${path}`);
    }

    const Example = lazy(async () => {
      const [Demo, source] = await Promise.all([loadDemo(), loadSource()]);

      return {
        default: function GuideExample({ section }: { section: string }) {
          return (
            <ExampleFrame section={section} source={source}>
              <Demo />
            </ExampleFrame>
          );
        },
      };
    });

    return [path, Example];
  }),
);
