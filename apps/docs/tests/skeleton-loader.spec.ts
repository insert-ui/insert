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

test("the loaded avatar names the person behind the initials", async ({ page }) => {
  await page.goto("/skeleton-loader");
  await selectExampleTheme(page, "Dark");

  const demo = page.getByRole("region", { name: "Loading an avatar" });
  const avatar = demo.getByRole("img", { name: "Paste Engineer" });
  const status = demo.getByRole("status");
  await expect(status).toHaveText("Loading avatar");
  await demo.getByRole("button", { name: "Load content" }).press("Enter");
  await expect(status).toHaveText("Avatar loaded");
  await expect(avatar).toBeVisible();
  await expect(avatar).toHaveText("PE");

  await demo.getByRole("button", { name: "Reset" }).press("Space");
  await expect(status).toHaveText("Loading avatar");
  await expect(avatar).toHaveCount(0);
});
