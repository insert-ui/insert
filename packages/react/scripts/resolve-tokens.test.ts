import { expect, test } from "bun:test";
import { readTokenSources, resolveTokens } from "./resolve-tokens.ts";

test("source scale edits update derived negatives in both themes", async () => {
  const source = await readTokenSources();
  const space = source.light.private["space-40-dimension"];

  if (!space) {
    throw new Error("Missing positive spacing source");
  }

  space.$value = { unit: "rem", value: 2 };

  for (const theme of ["light", "dark"] as const) {
    const rows = await resolveTokens(source, theme);

    expect(rows.find((row) => row.name === "space40")?.value).toBe("2rem");
    expect(rows.find((row) => row.name === "spaceNegative40")?.value).toBe("-2rem");
  }
});
