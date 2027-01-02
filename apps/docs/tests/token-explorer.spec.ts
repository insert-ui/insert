import { expect, test } from "playwright/test";
import { selectExampleTheme } from "./select-example-theme.ts";

test("token filters keep the query and group when the example theme changes", async ({ page }) => {
  await page.goto("/tokens");
  const search = page.getByRole("searchbox", { name: "Search tokens" });
  const group = page.getByRole("combobox", { name: "Token group" });
  const theme = page.getByRole("combobox", { name: "Token theme" });
  const count = page.getByRole("status").filter({ hasText: "token" });

  await search.fill("colorText");
  await search.press("Tab");
  await expect(group).toBeFocused();
  await group.selectOption({ label: "Spacing" });
  await expect(count).toHaveText("0 tokens in 0 groups");
  await group.selectOption({ label: "Text colors" });
  await expect(count).toHaveText(/\d+ tokens in 1 group/);
  await search.fill("var(--text-colors-color-text)");
  await expect(count).toHaveText("1 token in 1 group");

  await search.fill("#14301f");
  await expect(count).toHaveText("0 tokens in 0 groups");
  await expect(page.getByText("No tokens found")).toBeVisible();
  await selectExampleTheme(page, "Forest");
  await expect(theme).toHaveValue("forest");
  await expect(search).toHaveValue("#14301f");
  await expect(group).toHaveValue("textColors");
  await expect(count).toHaveText("1 token in 1 group");

  await group.press("Tab");
  await expect(theme).toBeFocused();
  await theme.press("ArrowUp");
  await expect(theme).toHaveValue("dark");
  await expect(count).toHaveText("0 tokens in 0 groups");
  await theme.press("Tab");
  const clear = page.getByRole("button", { name: "Clear filters" });
  await expect(clear).toBeFocused();
  await clear.press("Enter");
  await expect(search).toBeFocused();
  await expect(search).toHaveValue("");
  await expect(group).toHaveValue("");
  await expect(theme).toHaveValue("dark");
  await expect(count).toHaveText(/Showing \d+ of \d+ tokens in \d+ groups/);
});
