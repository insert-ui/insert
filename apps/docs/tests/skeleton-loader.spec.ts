import { expect, test } from "playwright/test";
import { selectExampleTheme } from "./select-example-theme.ts";

test("a paragraph has one status for all five placeholders", async ({ page }) => {
  await page.goto("/skeleton-loader");

  const demo = page.getByRole("region", { name: "Loading a paragraph" });
  const status = demo.getByRole("status");
  const load = demo.getByRole("button", { name: "Load content" });

  await selectExampleTheme(page, "Dark");
  await expect(demo.locator('[data-panda-theme="dark"]')).toBeVisible();
  await expect(status).toHaveText("Loading paragraph");
  await expect(demo.locator('[aria-hidden="true"] [aria-busy="true"]')).toHaveCount(5);
  await load.press("Enter");
  await expect(load).toBeFocused();
  await expect(status).toHaveText("Paragraph loaded");
  await expect(demo.getByRole("paragraph")).toBeVisible();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Space");
  await expect(status).toHaveText("Loading paragraph");
});
