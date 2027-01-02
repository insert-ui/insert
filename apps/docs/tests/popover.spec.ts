import { expect, test } from "playwright/test";
import { selectExampleTheme } from "./select-example-theme.ts";

test("a filter opens from the listbox and returns focus to the selected option", async ({
  page,
}) => {
  await page.goto("/popover");
  await selectExampleTheme(page, "Dark");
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
  await selectExampleTheme(page, "Forest");
  await page.getByRole("link", { exact: true, name: "Popover" }).click();
  const trigger = page.getByRole("button", { name: "Abrir popover" });
  await trigger.press("Enter");
  const dialog = page.locator('[data-panda-theme="forest"]').getByRole("dialog", { name: "Cita" });
  await expect(dialog).toContainText("Vivir en las fronteras");
  await dialog.getByRole("button", { name: "Cerrar popover" }).click();
  await expect(trigger).toBeFocused();
});

test("Save commits permissions and Cancel discards changes", async ({ page }) => {
  await page.goto("/popover");
  const example = page.getByRole("region", { name: "Popover with interactive content" });
  await selectExampleTheme(page, "Dark");
  await expect(example.locator("[data-panda-theme=dark]")).toBeVisible();
  const trigger = example.getByRole("button", { name: "Open popover" });
  const dialog = page.getByRole("dialog", { name: "Update API key permissions" });
  const group = dialog.getByRole("group", { name: "API key permissions" });
  const full = group.getByRole("checkbox", { name: "Full access" });
  const restricted = group.getByRole("checkbox", { name: "Restricted access" });
  const save = dialog.getByRole("button", { name: "Save" });

  await trigger.press("Enter");
  await expect(save).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(restricted).toBeFocused();
  await page.keyboard.press("Space");
  await expect(restricted).toBeChecked();
  await save.press("Enter");
  await expect(trigger).toBeFocused();

  await trigger.press("Enter");
  await expect(restricted).toBeChecked();
  await full.press("Space");
  await expect(full).toBeChecked();
  await dialog.getByRole("button", { name: "Cancel" }).press("Enter");
  await expect(trigger).toBeFocused();

  await trigger.press("Enter");
  await expect(full).not.toBeChecked();
  await expect(restricted).toBeChecked();
});
