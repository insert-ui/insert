import { expect, test } from "bun:test";
import { readTokenSources, resolveTokens } from "./resolve-tokens.ts";
import { categories } from "./token-categories.ts";

test("generated modules expose semantic values in their declared categories", async () => {
  const sources = await readTokenSources();

  for (const theme of ["light", "dark"] as const) {
    const values =
      theme === "light"
        ? await import("../src/tokens/light.ts")
        : await import("../src/tokens/dark.ts");

    const rows = await resolveTokens(sources, theme);

    const expected = [
      ...rows.map((row) => row.name),
      ...Object.values(categories).map(([group]) => group),
      "theme",
    ].sort();

    expect(Object.keys(values).sort()).toEqual(expected);

    for (const [category, [group]] of Object.entries(categories)) {
      expect(Object.entries<string>(values.theme[group])).toEqual(
        rows
          .filter((row) => row.metadata.category === category)
          .map((row) => [row.name, row.value]),
      );
    }
  }
});
