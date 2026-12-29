import { expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { Box } from "./index.ts";

test("Box separates HTML dimensions from style props", () => {
  const html = renderToStaticMarkup(
    <Box
      aria-label="Label"
      as="input"
      className="field"
      htmlWidth={20}
      padding="space20"
      size="size40"
    />,
  );

  expect(html).toContain("<input");
  expect(html).toContain('width="20"');
  expect(html).toContain('aria-label="Label"');
  expect(html).toContain("field");
  expect(html).toContain("size_size40");
  expect(html).not.toContain(" padding=");
});
