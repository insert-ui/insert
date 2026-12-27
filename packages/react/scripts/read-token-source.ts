import { readFile } from "node:fs/promises";
import { visit } from "jsonc-parser";
import { z } from "zod";

export function parseSource(text: string, filename: string): z.infer<ReturnType<typeof z.json>> {
  const keys: Array<Set<string>> = [];

  visit(text, {
    onObjectBegin() {
      keys.push(new Set());
    },
    onObjectEnd() {
      keys.pop();
    },
    onObjectProperty(name) {
      const current = keys.at(-1);

      if (current?.has(name)) {
        throw new Error(`${filename}: duplicate key ${name}`);
      }

      current?.add(name);
    },
  });

  return z.json().parse(JSON.parse(text));
}

export async function readSource(filename: URL): Promise<z.infer<ReturnType<typeof z.json>>> {
  return parseSource(await readFile(filename, "utf8"), filename.pathname);
}
