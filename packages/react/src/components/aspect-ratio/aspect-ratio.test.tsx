import { expect, test } from "bun:test";
import { renderToString } from "react-dom/server";
import { AspectRatio } from "./index.ts";

test.each(["", "10:a", "4:", "0:3", "4:0", "1:2:3"])("rejects invalid ratio %s", (ratio) => {
  expect(() => renderToString(<AspectRatio ratio={ratio}>Preview</AspectRatio>)).toThrow();
});
