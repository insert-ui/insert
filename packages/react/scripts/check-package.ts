import { $ } from "bun";
import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { devDependencies } from "../package.json";

const input = process.argv[2];

assert(
  input && (input === "--pack" || input.endsWith(".tgz")),
  "Usage: bun packages/react/scripts/check-package.ts <package.tgz> | --pack",
);

const consumer = await mkdtemp(join(tmpdir(), "insert-package-"));

const tarball = input === "--pack" ? join(consumer, "insert-ui-react.tgz") : resolve(input);

const files = {
  "imports.mjs": `
    import { Box, Text } from "@insert-ui/react";
    import { createTheme, darkTheme, lightTheme, themePreset } from "@insert-ui/react/theme";
  `,
  "index.css": "@layer reset, base, tokens, recipes, utilities;",
  "index.html": '<link rel="stylesheet" href="/index.css">',
  "package.json": JSON.stringify({
    dependencies: {
      "@insert-ui/react": `file:${tarball}`,
      "@pandacss/dev": devDependencies["@pandacss/dev"],
      "@types/react": devDependencies["@types/react"],
      react: devDependencies.react,
      typescript: devDependencies.typescript,
      vite: devDependencies.vite,
    },
    private: true,
    type: "module",
  }),
  "panda.config.ts": `
    import { defineConfig } from "@pandacss/dev";
    import { createTheme, lightTheme, themePreset } from "@insert-ui/react/theme";

    const brand = createTheme(lightTheme, {
      backgroundColors: { colorBackgroundBrand10: "#243b53" },
    });

    export default defineConfig({
      designSystem: "@insert-ui/react",
      include: ["./src/**/*.{ts,tsx}"],
      presets: [themePreset({ brand })],
    });
  `,
  "postcss.config.mjs": `export default { plugins: { "@pandacss/dev/postcss": {} } };`,
  "src/example.tsx": `
    import { Box, InlineControlGroup, Text } from "@insert-ui/react";

    <Box backgroundColor="colorBackgroundBrand10" padding="space70"><Text>Installed</Text></Box>;

    <InlineControlGroup
      fieldStyleProps={{ _hover: { padding: "space190" }, marginRight: "space160", padding: ["space170", "space180"] }}
      legend="Plan"
      orientation="horizontal"
      padding="space150"
    >
      <span>Basic</span>
      <span>Plus</span>
    </InlineControlGroup>;

    // @ts-expect-error Text colors are not background colors.
    <Box backgroundColor="colorText" />;
  `,
};

try {
  if (input === "--pack") {
    await $.cwd(resolve(import.meta.dir, ".."))`bun pm pack --filename ${tarball}`;
  }

  for (const [name, content] of Object.entries(files)) {
    await Bun.write(join(consumer, name), content);
  }

  const run = $.cwd(consumer);

  await run`bun install --ignore-scripts --prefer-offline`;
  await run`node imports.mjs`;
  await run`node_modules/.bin/tsc --strict --noEmit --skipLibCheck --jsx react-jsx --module preserve panda.config.ts src/example.tsx`;
  await run`node_modules/.bin/vite build`;

  const css = (await run`cat dist/assets/*.css`.text()).replaceAll(/\s/g, "");

  assert(css.includes("font-size:var(--font-sizes-font-size30)"), "Missing Text default font size");
  assert(css.includes("padding:var(--spacings-space70)"), "Missing consumer Box padding");
  assert(css.includes("padding:var(--spacings-space150)"), "Missing group padding");
  assert(css.includes("padding:var(--spacings-space170)"), "Missing field padding");
  assert(css.includes("padding:var(--spacings-space180)"), "Missing responsive field padding");
  assert(css.includes("padding:var(--spacings-space190)"), "Missing field hover padding");
  assert(css.includes("column-gap:var(--spacings-space160)"), "Missing picker gap");
} finally {
  await rm(consumer, { force: true, recursive: true });
}
