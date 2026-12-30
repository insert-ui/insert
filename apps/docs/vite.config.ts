import { cloudflare } from "@cloudflare/vite-plugin";
import pandacss from "@pandacss/dev/postcss";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { defaultClientConditions, defineConfig } from "vite";

export default defineConfig(({ command }) => {
  const usesBuiltPackage = command === "build";
  const sourceConditions = usesBuiltPackage ? [] : ["@insert-ui/source"];

  return {
    css: {
      postcss: {
        plugins: [
          pandacss({
            codegen: false,
            configPath: usesBuiltPackage ? "panda.config.ts" : "panda.dev.config.ts",
          }),
        ],
      },
    },
    environments: {
      // This list replaces Vite's defaults. The Cloudflare plugin adds the defaults for ssr.
      client: { resolve: { conditions: [...sourceConditions, ...defaultClientConditions] } },
      ssr: { resolve: { conditions: sourceConditions } },
    },
    plugins: [
      cloudflare({ viteEnvironment: { name: "ssr" } }),
      tanstackStart({
        prerender: {
          // Cloudflare serves /box from box.html. It redirects /box to /box/ for box/index.html.
          autoSubfolderIndex: false,
          enabled: true,
          // The Worker redirects the index route, so it has no page of its own.
          filter: ({ path }) => path !== "/",
        },
      }),
      react(),
    ],
  };
});
