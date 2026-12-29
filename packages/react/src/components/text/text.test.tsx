import { expect, test } from "bun:test";
import type { ComponentPropsWithRef } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Text } from "./index.ts";

function Link({ _id, ...props }: ComponentPropsWithRef<"a"> & { _id: string }) {
  return (
    <a {...props} href={`/records/${_id}`}>
      Read
    </a>
  );
}

test("Text preserves custom props, typography, states and inline styles", () => {
  const html = renderToStaticMarkup(
    <Text _hover={{ opacity: 0.5 }} _id="abc" as={Link} style={{ opacity: 1 }} />,
  );

  expect(html).toStartWith("<a ");
  expect(html).toContain('href="/records/abc"');
  expect(html).toContain("font-size_fontSize30");
  expect(html).toContain("hover:opacity");
  expect(html).toContain("opacity:1");
});
