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

const core = ["about", "accessibility", "examples", "api"];

const outline = [
  "about",
  "accessibility",
  "examples",
  "variants-and-states",
  "composition",
  "usage-guidelines",
  "do-and-dont",
  "api",
  "related-components",
];

function checkExamples(slug: string, source: string | undefined, files: Array<string>) {
  if (!source) {
    throw new Error(`Add packages/react/src/components/${slug}/${slug}.mdx`);
  }

  const anchors = new Set(["live-example", "main", "page-sections"]);

  const nodes = parser(source, {
    disableParsingRawHTML: true,
    slugify(text, slugify) {
      const id = slugify(text);

      if (!id || anchors.has(id)) {
        throw new Error(`${slug}.mdx: give "${text}" a unique anchor (#${id})`);
      }

      anchors.add(id);

      return id;
    },
  });

  if (nodes[0]?.type !== RuleType.heading || nodes[0].level !== 1) {
    throw new Error(`${slug}.mdx: start with # Title`);
  }

  if (nodes[1]?.type !== RuleType.paragraph) {
    throw new Error(`${slug}.mdx: add an introductory paragraph after the title`);
  }

  if (!files.length) {
    throw new Error(`Add apps/docs/src/examples/${slug}/<heading-id>.tsx for a ## or ### heading`);
  }

  const unmatched = new Set(files);
  const sections = new Map<string, boolean>();
  let section = "";
  let level = 1;
  let nestedDemo = false;

  for (const node of nodes.slice(2)) {
    if (node.type === RuleType.paragraph && section) {
      sections.set(section, true);
    }

    if (node.type !== RuleType.heading) {
      continue;
    }

    if (node.level === 1 || node.level > level + 1 || node.level > 4) {
      throw new Error(
        `${slug}.mdx: use one title and nest ## through #### without skipping levels at #${node.id}`,
      );
    }

    level = node.level;

    if (level === 2) {
      section = node.id.startsWith("about-") ? "about" : node.id;
      sections.set(section, false);
    }

    if (level <= 3 && unmatched.delete(examplePath(slug, node.id))) {
      if (anchors.has(`source-${node.id}`)) {
        throw new Error(`${slug}.mdx: reserve #source-${node.id} for View TSX`);
      }

      if (level === 3) {
        nestedDemo = true;
      }
    }
  }

  for (const file of unmatched) {
    throw new Error(`Rename ${file} to match a ## or ### heading in ${slug}.mdx`);
  }

  if (!nestedDemo && !sections.has("examples")) {
    return;
  }

  for (const id of core) {
    if (!sections.get(id)) {
      throw new Error(`${slug}.mdx: add a ## ${id} section with explanatory prose`);
    }
  }

  let previous = -1;

  for (const id of sections.keys()) {
    const index = outline.indexOf(id);

    if (index === -1) {
      continue;
    }

    if (index < previous) {
      throw new Error(`${slug}.mdx: move #${id} before #${outline[previous]}`);
    }

    previous = index;
  }
}

const lead = "# Date picker\n\nChoose a date.";

const flat = `${lead}\n\n## Select a range`;

const grouped = `${lead}

## About Date Pickers

Choose one day or a range.

## Accessibility

Label the field.

## Examples

### Select a range

Set the start and end dates.

#### Keyboard

Use the arrow keys.

## Calendar conventions

The first day varies by region.

## Composition

Pair the field with a calendar.

## API

Pass a date.`;

const files = ["./examples/date-picker/select-a-range.tsx"];

test("flat and grouped guides can attach examples to sections and topics", () => {
  checkExamples("date-picker", flat, files);
  checkExamples("date-picker", grouped, [
    ...files,
    "./examples/date-picker/about-date-pickers.tsx",
  ]);
});

test.each([
  [undefined, "date-picker.mdx"],
  [flat.slice(2), "# Title"],
  ["# Date picker\n\n## Select a range", "introductory paragraph"],
  [`${flat}\n\n# Another title`, "one title"],
  [`${flat}\n\n### Select a range!`, "unique anchor"],
  [`${flat}\n\n#### Keyboard`, "skipping levels"],
  [lead, "select-a-range.tsx"],
  [grouped.replace("About Date Pickers", "Overview"), "about"],
  [grouped.replace("## Examples", "## Demos"), "examples"],
  [grouped.replace("Label the field.", ""), "accessibility"],
  [grouped.replace("## Composition", "## Related components"), "before"],
  [`${flat}\n\n## Examples\n\nChoose a date.`, "about"],
  [grouped.replace("## API", "## Props"), "api"],
] as const)("rejects invalid guide %#", (source, error) => {
  expect(() => checkExamples("date-picker", source, files)).toThrow(error);
});

test("a guide needs a live example", () => {
  expect(() => checkExamples("date-picker", flat, [])).toThrow("examples/date-picker");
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
