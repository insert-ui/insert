import { expect, test } from "playwright/test";

test("the conference notice moves focus only after a user toggles it", async ({ page }) => {
  await page.goto("/box");
  await expect(page.getByRole("radio", { name: "Dark" })).toBeEnabled();
  await page.getByRole("link", { exact: true, name: "Callout" }).click();

  const dismiss = page.getByRole("button", { name: "Dismiss conference notice" });
  const show = page.getByRole("button", { name: "Show conference notice" });

  await expect(dismiss).toBeVisible();
  await expect(dismiss).not.toBeFocused();
  await dismiss.focus();

  for (const key of ["Enter", "Space"]) {
    await page.keyboard.press(key);
    await expect(show).toBeFocused();
    await page.keyboard.press(key);
    await expect(dismiss).toBeFocused();
  }
});
