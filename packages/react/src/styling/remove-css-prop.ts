import { definePlugin } from "@pandacss/dev";

const edits = [
  // splitJsxProps skips these props, so they reach neither the styles nor the element.
  ["jsx/helper.js", "key === 'as' ||", "key === 'as' || key === 'css' ||"],
  [
    "types/system.d.ts",
    "export type JsxStyleProps = SystemStyleObject & WithCss",
    "export type JsxStyleProps = SystemStyleObject",
  ],
] as const;

/**
 * Remove the `css` prop from the components that Panda generates, so style props are the one way to
 * style a component. A wrapper around Box cannot do this, because `styled(Box, variants)` reads
 * Box's base element and skips the wrapper.
 */
export const removeCssProp = definePlugin({
  hooks: {
    "codegen:prepare": ({ artifacts }) => {
      const files = artifacts.flatMap((artifact) => artifact.files);

      for (const [path, from, to] of edits) {
        const file = files.find((candidate) => candidate.path === path);

        if (file?.code.split(from).length !== 2) {
          throw new Error(`Expected one "${from}" in Panda's ${path}. Update remove-css-prop.ts.`);
        }

        file.code = file.code.replace(from, to);
      }

      return artifacts;
    },
  },
  name: "insert-remove-css-prop",
});
