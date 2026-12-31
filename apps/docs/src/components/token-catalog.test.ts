import { expect, test } from "bun:test";
import { createTheme, darkTheme, lightTheme } from "../../../../packages/react/src/tokens/index.ts";
import { forest } from "../../../storybook/themes.ts";
import { filterTokenGroups, readTokenGroups } from "./token-catalog.ts";

const forestTheme = createTheme(lightTheme, forest);

const light = readTokenGroups(lightTheme, "light");

test("each theme lists every public name and value in the right group", () => {
  for (const [theme, groups] of [
    [lightTheme, light],
    [darkTheme, readTokenGroups(darkTheme, "dark")],
    [forestTheme, readTokenGroups(forestTheme, "forest")],
  ] as const) {
    const values = Object.fromEntries(
      groups.map(({ entries, key }) => [
        key,
        Object.fromEntries(entries.map(({ name, value }) => [name, value])),
      ]),
    );

    expect(values).toEqual({ ...theme });

    for (const { entries } of groups) {
      expect(entries.every(({ variable }) => variable.startsWith("var(--"))).toBe(true);
    }
  }
});

test("search accepts names, CSS variables, values and equivalents", () => {
  for (const query of [
    "COLOR Text",
    "color-text",
    "--text-colors-color-text",
    "var(--text-colors-color-text)",
    "rgb(7.0588% 10.98% 17.647%)",
    "#121C2D",
  ]) {
    expect(filterTokenGroups(light, query, "textColors")[0]?.entries[0]).toMatchObject({
      description: "Body text color",
      name: "colorText",
      variable: "var(--text-colors-color-text)",
    });
  }

  expect(filterTokenGroups(light, "16px", "spacings")[0]?.entries).toContainEqual(
    expect.objectContaining({ value: "1rem" }),
  );
});

test("search respects both the selected group and the active theme", () => {
  const groups = readTokenGroups(forestTheme, "forest");
  expect(filterTokenGroups(groups, "#14301f", "textColors")[0]?.entries[0]?.name).toBe("colorText");
  expect(filterTokenGroups(groups, "#14301f", "spacings")).toEqual([]);
  expect(filterTokenGroups(light, "#14301f", "")).toEqual([]);
});

test("a negative spacing search keeps the minus sign", () => {
  expect(filterTokenGroups(light, "-1rem", "spacings")[0]?.entries.map(({ name }) => name)).toEqual(
    ["spaceNegative50"],
  );
});

test("contrast pairings use public names", () => {
  expect(filterTokenGroups(light, "colorText", "textColors")[0]?.entries[0]?.pairings).toEqual([
    { label: "Text", names: expect.arrayContaining(["colorBackgroundBody"]) },
  ]);
});

test("Dark uses Light's inverse error border", () => {
  expect(darkTheme.boxShadows.shadowBorderErrorWeak).toBe(
    lightTheme.boxShadows.shadowBorderErrorWeak,
  );
});

test("Forest uses Light's strong border for the default field boundary", () => {
  expect(forestTheme.boxShadows.shadowBorder).toBe(lightTheme.boxShadows.shadowBorderStrong);
});
