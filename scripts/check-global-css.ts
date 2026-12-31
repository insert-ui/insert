import { $ } from "bun";
import { parse } from "postcss";

const files = await $`git ls-files --cached --others --exclude-standard -z -- "*.css"`.text();

for (const file of files.split("\0").filter(Boolean)) {
  const source = Bun.file(file);

  if (!(await source.exists())) {
    continue;
  }

  const root = parse(await source.text(), { from: file });

  for (const node of root.nodes) {
    if (node.type === "comment") {
      continue;
    }

    if (node.type === "atrule") {
      if (node.name === "layer" && !node.nodes) {
        continue;
      }

      if (
        node.name === "font-face" &&
        node.nodes?.every((child) => child.type === "decl" || child.type === "comment")
      ) {
        continue;
      }
    }

    process.stderr.write(
      `${file}:${node.source?.start?.line} Only @layer declarations and @font-face are allowed. Use Box or Text style props for component styles.\n`,
    );
    process.exitCode = 1;
  }
}
