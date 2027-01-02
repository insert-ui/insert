import { expect, test } from "playwright/test";
import { selectExampleTheme } from "./select-example-theme.ts";

test("the app header and its skip link appear together", async ({ page }) => {
  await page.goto("/app-header");
  const demo = page.getByRole("region", { exact: true, name: "Sidebar with and without a header" });
  const toggle = demo.getByRole("checkbox", { name: "Show app header" });
  await expect(toggle).toBeEnabled();

  for (const header of [true, false]) {
    await toggle.setChecked(header);
    await expect(demo.getByRole("link", { name: "Skip to app header" })).toHaveCount(
      header ? 1 : 0,
    );

    for (const name of [
      "Skip to main content",
      "Skip to navigation",
      ...(header ? ["Skip to app header"] : []),
    ]) {
      const link = demo.getByRole("link", { name });
      await link.press("Enter");
      const destination = await link.getAttribute("href");
      await expect(demo.locator('[id="' + destination?.slice(1) + '"]')).toBeFocused();
    }
  }
});

test("compact push reserves space after lazy navigation and closes completely on mobile", async ({
  page,
}) => {
  await page.goto("/box");
  await selectExampleTheme(page, "Dark");
  await page.getByRole("link", { exact: true, name: "Sidebar" }).first().click();
  const demo = page.getByRole("region", { exact: true, name: "Compact push Sidebar" });
  const rail = demo.locator('[data-panda-theme="dark"] aside');
  const content = demo.locator('[data-paste-element="SIDEBAR_PUSH_CONTENT_WRAPPER"]');
  await expect(rail).toHaveCSS("width", "76px");
  await expect(content).toHaveCSS("margin-left", "76px");
  await demo.getByRole("button", { name: "Open sidebar" }).press("Enter");
  await expect(rail).toHaveCSS("width", "240px");
  await expect(content).toHaveCSS("margin-left", "240px");
  await page.setViewportSize({ height: 800, width: 375 });
  await expect(content).toHaveCSS("margin-left", "0px");
  await demo.getByRole("button", { name: "Close sidebar" }).press("Enter");
  await expect(rail).toBeHidden();
  await expect(demo.getByRole("button", { name: "Toggle Push Sidebar" })).toBeFocused();
  await expect(demo.getByRole("link", { name: "Skip to navigation" })).toHaveCount(0);
});
