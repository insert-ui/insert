import { expect, test } from "playwright/test";

test("retry announces the upload and keeps keyboard focus until Tab", async ({ page }) => {
  await page.setViewportSize({ height: 740, width: 360 });
  await page.goto("/box");
  await expect(page.getByRole("radio", { name: "Light" })).toBeEnabled();
  await page.getByRole("link", { exact: true, name: "Progress Bar" }).click();

  const demo = page.getByRole("region", { exact: true, name: "Error" });
  const retry = demo.getByRole("button", { name: "Retry upload" });

  await retry.press("Enter");
  await expect(retry).toHaveAttribute("aria-busy", "true");
  await expect(retry).toBeFocused();
  await expect(retry).toBeVisible();
  await expect(demo.getByRole("status")).toHaveText("Retrying upload…");
  await expect(demo.getByRole("progressbar")).not.toHaveAttribute("aria-valuenow");
  await page.keyboard.press("Tab");
  await expect(demo.locator("summary")).toBeFocused();
});
