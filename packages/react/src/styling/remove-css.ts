import { definePlugin } from "@pandacss/dev";

const edits = {
  "css/cva.js": [["'./css.js'", "'../internal/css.js'"]],
  "internal/css.js": [["'./conditions.js'", "'../css/conditions.js'"]],
  "jsx/helper.js": [
    [
      "import { css, cva } from '../css/index.js'",
      "import { cva } from '../css/index.js'\nimport { css } from '../internal/css.js'",
    ],
    // splitJsxProps skips these props, so they reach neither the styles nor the element.
    ["key === 'as' ||", "key === 'as' || key === 'css' ||"],
  ],
  "types/system.d.ts": [
    [
      "export type JsxStyleProps = SystemStyleObject & WithCss",
      "export type JsxStyleProps = SystemStyleObject",
    ],
  ],
} satisfies Record<string, Array<[from: string, to: string]>>;

/**
 * Remove `css()` and the `css` prop from the code that Panda generates, so style props are the one
 * way to style a component. A wrapper around Box cannot do this, because `styled(Box, variants)`
 * reads Box's base element and skips the wrapper.
 */
export const removeCss = definePlugin({
  hooks: {
    "codegen:prepare": ({ artifacts }) => {
      const files = new Map(
        artifacts.flatMap((artifact) => artifact.files).map((file) => [file.path, file]),
      );

      const css = artifacts.find((artifact) => artifact.id === "css");
      const runtime = files.get("css/css.js");
      const types = files.get("css/css.d.ts");

      if (!css || !runtime || !types) {
        throw new Error("Panda no longer generates css/css. Update remove-css.ts.");
      }

      // Panda's own code still needs css(). The package does not export the internal folder. Apps
      // re-export css/css, so that file must exist.
      const internal = { ...runtime, path: "internal/css.js" };

      css.files.push(internal);
      files.set(internal.path, internal);
      runtime.code = "export {};\n";
      types.code = "export {};\n";

      for (const [path, replacements] of Object.entries(edits)) {
        const file = files.get(path);

        for (const [from, to] of replacements) {
          if (file?.code.split(from).length !== 2) {
            throw new Error(`Expected one "${from}" in Panda's ${path}. Update remove-css.ts.`);
          }

          file.code = file.code.replace(from, to);
        }
      }

      return artifacts;
    },
  },
  name: "insert-remove-css",
});
