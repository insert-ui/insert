import { expect, test } from "playwright/test";

test("a filter opens from the listbox and returns focus to the selected option", async ({
  page,
}) => {
  await page.goto("/popover");
  await page.getByRole("radio", { name: "Dark" }).check();
  const option = page.getByRole("option", { name: "Open popover" });
  await expect(option).toHaveAttribute("aria-selected", "true");
  await expect(option).not.toHaveAttribute("aria-expanded");
  await option.press("Enter");
  const dialog = page.getByRole("dialog", { name: "Filter" });
  await dialog.getByRole("button", { name: "Toggle Form Pill selection" }).click();
  await page.keyboard.press("Escape");
  await expect(option).toBeFocused();
  await expect(option).toHaveAttribute("aria-selected", "false");
  await option.press("Enter");
  await dialog.getByRole("button", { name: "Close filter" }).click();
  await expect(option).toBeFocused();
  await option.press("Delete");
  await expect(page.getByRole("button", { name: "Restore filter" })).toBeVisible();
});

test("lazy navigation preserves the theme and Spanish dialog names", async ({ page }) => {
  await page.goto("/box");
  await page.getByRole("radio", { name: "Forest" }).check();
  await page.getByRole("link", { exact: true, name: "Popover" }).click();
  const trigger = page.getByRole("button", { name: "Abrir popover" });
  await trigger.press("Enter");
  const dialog = page.locator('[data-panda-theme="forest"]').getByRole("dialog", { name: "Cita" });
  await expect(dialog).toContainText("Vivir en las fronteras");
  await dialog.getByRole("button", { name: "Cerrar popover" }).click();
  await expect(trigger).toBeFocused();
});
