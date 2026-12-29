import { expect, test } from "bun:test";
import { parseSource } from "./read-token-source.ts";

test("source reader rejects duplicate keys before values can be overwritten", () => {
  expect(() => parseSource('{"tokens":{},"tokens":{}}', "duplicate.json")).toThrow("duplicate key");
});
