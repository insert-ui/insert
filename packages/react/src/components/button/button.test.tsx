import { expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { Button } from "./index.ts";

function PlusIcon() {
  return <svg aria-hidden />;
}

PlusIcon.displayName = "PlusIcon";

test.each([
  ["children", <Button key="children">{null}</Button>],
  [
    "fullWidth",
    <Button aria-label="Add" fullWidth key="fullWidth">
      <PlusIcon />
    </Button>,
  ],
  [
    "href",
    <Button as="a" href="" key="href">
      Home
    </Button>,
  ],
  [
    "i18nExternalLinkLabel",
    <Button as="a" href="https://example.com" key="label">
      Example
    </Button>,
  ],
])("Button reports a problem with %s that its types cannot find", (name, element) => {
  expect(() => renderToStaticMarkup(element)).toThrow(name);
});
