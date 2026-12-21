import { expect, mock, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { collect, compile, properties } from "../src/styling/build.ts";

const keys = collect(
  await Bun.file(new URL("../src/index.ts", import.meta.url)).text(),
  "index.ts",
);

const { classes } = await compile(new Set([...keys, "padding", "_hover", "opacity", "size"]));

await mock.module("insert-styles", () => ({ classes, cssKeys: properties, tokens: undefined }));

const { Box, Text } = await import("../src/index.ts");

test("Box forwards HTML attributes and separates native size from styling", () => {
  const html = renderToStaticMarkup(
    <Box
      aria-label="Label"
      as="input"
      className="field"
      data-test="input"
      nativeProps={{ size: 3 }}
      padding="space20"
      size="size40"
    />,
  );

  expect(html).toContain("<input");
  expect(html).toContain('size="3"');
  expect(html).toContain('aria-label="Label"');
  expect(html).toContain('data-test="input"');
  expect(html).toContain("field");
  expect(html).toContain("var(--insert-size40)");
  expect(html).not.toContain(" padding=");
});

const Link = ({ to, ...props }: { to: string }) => (
  <a {...props} href={to}>
    Read
  </a>
);

test("Text preserves defaults, state classes and inline precedence on a custom element", () => {
  const html = renderToStaticMarkup(
    <Text _hover={{ opacity: 0.5 }} as={Link} style={{ opacity: 1 }} to="/docs" />,
  );

  expect(html).toStartWith("<a ");
  expect(html).toContain('href="/docs"');
  expect(html).toContain("var(--insert-fontSize30)");
  expect(html).toContain("hover:opacity");
  expect(html).toContain("opacity:1");
});

test("uncompiled properties fail with the key and remedy", () => {
  expect(() => renderToStaticMarkup(<Box cursor="pointer" />)).toThrow(
    "cursor at breakpoint 0. Include",
  );
});
