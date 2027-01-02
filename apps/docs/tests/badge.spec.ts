import { expect, test } from "playwright/test";

for (const name of ["Badge with button functionality", "Identify an item as a beta release"]) {
  test(
    name + " reports the popover state after keyboard and outside dismissal",
    async ({ page }) => {
      await page.goto("/badge");
      await page.getByRole("radio", { name: "Dark" }).check();
      const example = page.getByRole("region", { exact: true, name });
      await expect(example.locator("[data-panda-theme=dark]")).toBeVisible();
      const trigger = example.getByRole("button", { expanded: false, name: "Beta" });
      const expanded = example.getByRole("button", { expanded: true, name: "Beta" });
      const popover = example.locator("[popover]");

      await trigger.click();
      await expanded.click();
      await expect(popover).toBeHidden();
      await trigger.press("Space");
      await expect(expanded).toBeVisible();
      await expect(popover).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(trigger).toBeVisible();
      await expect(popover).toBeHidden();
      await trigger.press("Enter");
      await expect(expanded).toBeVisible();
      await page.getByRole("heading", { exact: true, name: "Badge" }).click();
      await expect(trigger).toBeVisible();
      await expect(popover).toBeHidden();
    },
  );
}
