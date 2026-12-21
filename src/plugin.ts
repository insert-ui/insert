import { existsSync, globSync, mkdirSync, readFileSync, writeFileSync, watch } from "node:fs";
import { resolve, join } from "node:path";
import type { Plugin } from "vite";
import { lightTheme, type Theme } from "./tokens/index.ts";
import { collect, compile, properties } from "./styling/build.ts";

interface Options {
  sources?: Array<string>;
  themes?: Record<string, Theme>;
}

function write(path: string, content: string) {
  if (!existsSync(path) || readFileSync(path, "utf8") !== content) {
    writeFileSync(path, content);
  }
}

function generator(root: string, { sources = ["src"], themes }: Options, development: boolean) {
  const directory = join(root, ".insert");
  const entry = join(directory, "styles.js");
  const folders = sources.map((path) => resolve(root, path));

  const tokens = development
    ? Object.fromEntries(
        Object.entries(lightTheme).map(([group, values]) => [group, Object.keys(values)]),
      )
    : undefined;

  const files = new Map<string, Set<string>>();

  function update(path: string) {
    // Scanning the contract itself would include every state and token prop in local builds.
    if (
      path.startsWith(join(import.meta.dirname, "styling") + "/") ||
      path.startsWith(join(import.meta.dirname, "tokens") + "/") ||
      path === import.meta.filename
    ) {
      return;
    }

    if (existsSync(path)) {
      files.set(path, collect(readFileSync(path, "utf8"), path));
    } else {
      files.delete(path);
    }
  }

  async function generate() {
    const names = new Set([...files.values()].flatMap((set) => [...set]));
    const { classes, css } = await compile(names, themes, !development);
    mkdirSync(directory, { recursive: true });
    write(join(directory, "styles.css"), css);
    write(
      entry,
      `import "./styles.css";export const tokens=${JSON.stringify(tokens)};export const classes=${JSON.stringify(classes)};export const cssKeys=new Set(${JSON.stringify([...properties])});`,
    );
  }

  async function start() {
    update(join(import.meta.dirname, "index.ts"));

    for (const folder of folders) {
      for (const file of globSync("**/*.{ts,tsx,js,jsx}", {
        cwd: folder,
        exclude: ["**/node_modules/**", "**/*.d.ts"],
      })) {
        update(join(folder, file));
      }
    }

    await generate();
  }

  let pending = Promise.resolve();

  async function change(path: string) {
    if (!/\.[jt]sx?$/.test(path) || !folders.some((folder) => path.startsWith(folder + "/"))) {
      return;
    }

    update(path);
    pending = pending.then(generate, generate);

    return pending;
  }

  return { change, entry, folders, start };
}

export function insert(options: Options = {}): Plugin {
  let build: ReturnType<typeof generator>;

  return {
    async config(config, env) {
      build = generator(resolve(config.root ?? "."), options, env.command === "serve");
      await build.start();

      return { resolve: { alias: { "insert-styles": build.entry } } };
    },
    configureServer(server) {
      server.watcher.add(build.folders);
      server.watcher.on("all", (_event, path) => {
        void build.change(path).catch((error) => server.config.logger.error(String(error)));
      });
    },
    name: "insert",
  };
}

export async function insertNext(options: Options = {}) {
  const build = generator(process.cwd(), options, process.env.NODE_ENV === "development");
  await build.start();

  if (process.env.NODE_ENV === "development") {
    for (const folder of build.folders) {
      watch(folder, { persistent: false, recursive: true }, (_event, file) => {
        if (file) {
          void build
            .change(join(folder, file))
            .catch((error) => process.emitWarning(String(error)));
        }
      });
    }
  }

  return { turbopack: { resolveAlias: { "insert-styles": "./.insert/styles.js" } } };
}
