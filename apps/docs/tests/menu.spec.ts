import { expect, test } from "playwright/test";

for (const theme of ["light", "dark", "forest"]) {
  test("Edit retains the " + theme + " theme and skips disabled Save", async ({ page }) => {
    await page.goto("/keyboard-key");

    if (theme === "light") {
      await page.getByRole("radio", { name: "dark" }).check();
    }

    await page.getByRole("radio", { name: theme }).check();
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
