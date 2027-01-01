import { expect, test } from "bun:test";
import { renderToString } from "react-dom/server";
import { CornerOrnament, CornerOrnamentBase, CornerOrnamentContainer } from "./index.ts";

test("both parts require a container", () => {
  expect(() => renderToString(<CornerOrnament />)).toThrow("CornerOrnamentContainer");
  expect(() => renderToString(<CornerOrnamentBase />)).toThrow("CornerOrnamentContainer");
});

test("a counter needs a base of at least sizeIcon50", () => {
  const invalid = (
    // @ts-expect-error Paste has no badge placement for sizeIcon40.
    <CornerOrnamentContainer cornerOrnamentType="badge" size="sizeIcon40">
      <CornerOrnament />
    </CornerOrnamentContainer>
  );

  expect(() => renderToString(invalid)).toThrow("sizeIcon40");
});
