import { expect, test } from "playwright/test";
import { selectExampleTheme } from "./select-example-theme.ts";

for (const theme of ["light", "dark", "forest"]) {
  test("Edit retains the " + theme + " theme and skips disabled Save", async ({ page }) => {
    await page.goto("/keyboard-key");

    if (theme === "light") {
      await selectExampleTheme(page, "dark");
    }

    await selectExampleTheme(page, theme);
    const example = page.getByRole("region", { exact: true, name: "Disabled Keyboard Key" });
    const button = example.getByRole("button", { name: "Edit" });
    await button.press("Enter");
    const menu = example.locator('[data-panda-theme="' + theme + '"]').getByRole("menu");
    const cut = menu.getByRole("menuitem", { name: /Cut/ });
    const save = menu.getByRole("menuitem", { name: /Save/ });
    await expect(cut).toBeFocused();
    await expect(save).toBeDisabled();
    await expect(save).toHaveAttribute("aria-keyshortcuts", "Meta+S");
    await expect(save.locator("kbd")).toHaveText(["Cmd", "S"]);
    await page.keyboard.press("ArrowDown");
    await expect(menu.getByRole("menuitem", { name: /Paste/ })).toBeFocused();
    await page.keyboard.press("ArrowUp");
    await expect(cut).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(button).toBeFocused();
  });
}

test("keyboard focus remains visible when forced colors remove shadows", async ({ page }) => {
  await page.emulateMedia({ forcedColors: "active" });
  await page.goto("/keyboard-key");
  await selectExampleTheme(page, "Dark");
  await page.getByRole("button", { exact: true, name: "Edit" }).press("Enter");
  const item = page.getByRole("menuitem", { name: /Cut/ });
  await expect(item).toBeFocused();
  await expect(item).toHaveCSS("box-shadow", "none");
  await expect(item).toHaveCSS("outline-style", "solid");
  await expect(item).toHaveCSS("outline-width", "2px");
  await expect(item).not.toHaveCSS("outline-color", "rgba(0, 0, 0, 0)");
});
