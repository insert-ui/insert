import { expect, test } from "bun:test";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { parser, RuleType } from "markdown-to-jsx/react";
import { collectGuides, examplePath } from "./guides.ts";

test("guide URLs use folder names and navigation follows the titles", () => {
  const source = "# Date picker\n\nChoose a date.";

  const files = {
    "components/alert/alert.mdx": "# Warning",
    "components/date-picker/date-picker.mdx": source,
  };

  expect(collectGuides(files)).toEqual([
    { slug: "date-picker", source, title: "Date picker" },
    { slug: "alert", source: "# Warning", title: "Warning" },
  ]);
});

function checkExamples(slug: string, source: string | undefined, files: Array<string>) {
  if (!source) {
    throw new Error(`Add packages/react/src/components/${slug}/${slug}.mdx`);
  }

  const sections = parser(source, { disableParsingRawHTML: true }).flatMap((node) =>
    node.type === RuleType.heading && node.level === 2 ? [examplePath(slug, node.id)] : [],
  );

  if (!files.length) {
    throw new Error(
      `Add apps/docs/src/examples/${slug}/<section-id>.tsx for a ## heading in ${slug}.mdx`,
    );
  }

  for (const file of files) {
    if (!sections.includes(file)) {
      throw new Error(`Rename ${file} to match a ## heading in ${slug}.mdx`);
    }
  }
}

test("a component needs a guide and an example under a matching heading", () => {
  const source = "# Date picker\n\nChoose a date.\n\n## Select a range";
  const files = ["./examples/date-picker/select-a-range.tsx"];

  expect(() => checkExamples("date-picker", undefined, files)).toThrow("date-picker.mdx");
  expect(() => checkExamples("date-picker", source, [])).toThrow("examples/date-picker");
  expect(() => checkExamples("date-picker", "# Date picker", files)).toThrow("select-a-range.tsx");
  checkExamples("date-picker", source, files);
});

const tsx = new Bun.Transpiler({ loader: "tsx" });

const components = join(import.meta.dir, "../../../packages/react/src/components");

const guides = collectGuides(
  Object.fromEntries(
    Array.from(new Bun.Glob("*/*.mdx").scanSync({ cwd: components }), (path) => [
      path,
      readFileSync(join(components, path), "utf8"),
    ]),
  ),
);

const examples = Array.from(
  new Bun.Glob("examples/*/*.tsx").scanSync({ cwd: import.meta.dir }),
  (path) => `./${path}`,
);

for (const folder of readdirSync(components, { withFileTypes: true })) {
  if (folder.isDirectory()) {
    const slug = folder.name;
    test(`${slug} publishes a guide and live examples`, () => {
      const guide = guides.find((item) => item.slug === slug);
      const files = examples.filter((path) => path.startsWith(`./examples/${slug}/`));
      checkExamples(slug, guide?.source, files);

      for (const file of files) {
        const source = readFileSync(join(import.meta.dir, file), "utf8");

        if (!tsx.scan(source).exports.includes("default")) {
          throw new Error(`Export the example component as the default in ${file}`);
        }
      }
    });
  }
}
