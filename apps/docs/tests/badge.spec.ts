import { expect, test } from "playwright/test";
import { selectExampleTheme } from "./select-example-theme.ts";

for (const name of ["Badge with button functionality", "Identify an item as a beta release"]) {
  test(name + " returns focus after button, keyboard and outside dismissal", async ({ page }) => {
    await page.goto("/badge");
    await selectExampleTheme(page, "Dark");
    const example = page.getByRole("region", { exact: true, name });
    await expect(example.locator("[data-panda-theme=dark]")).toBeVisible();
    const trigger = example.getByRole("button", { expanded: false, name: "Beta" });
    const dialog = page.getByRole("dialog", { name: "Beta mode" });
    await trigger.click();
    await expect(dialog).toContainText("This product is in beta");
    await dialog.getByRole("button", { name: "Close beta details" }).click();
    await expect(trigger).toBeFocused();
    await trigger.press("Space");
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(trigger).toBeFocused();
    await trigger.press("Enter");
    await expect(dialog).toBeVisible();
    await page.mouse.click(5, 5);
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
  });
}
