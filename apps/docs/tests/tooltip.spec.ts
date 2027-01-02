import { expect, type Locator, test } from "playwright/test";
import { selectExampleTheme } from "./select-example-theme.ts";

async function expectPausedFade(tooltip: Locator) {
  await expect
    .poll(() => tooltip.evaluate((node) => node.getAnimations()[0]?.playState))
    .toBe("paused");
}

for (const reducedMotion of ["no-preference", "reduce"] as const) {
  test("Tooltip dismisses on Escape with motion preference " + reducedMotion, async ({ page }) => {
    await page.emulateMedia({ reducedMotion });
    await page.goto("/tooltip");

    const button = page.getByRole("button", { name: "Download" });
    const tooltip = page.getByRole("tooltip");
    const description = "Save a copy to your device.";

    await expect(page.getByRole("radio", { name: "Light" })).toBeEnabled();
    await page.getByRole("link", { exact: true, name: "keyboard shortcuts" }).focus();
    await page.evaluate(() => {
      document.addEventListener("transitionrun", (event) => {
        const target = document.querySelector('[role="tooltip"]');

        if (event.propertyName === "opacity" && target && event.target === target) {
          for (const animation of target.getAnimations()) {
            animation.pause();
          }
        }
      });
    });

    await page.keyboard.press("Tab");
    await expect(button).toBeFocused();
    await expect(button).toHaveAccessibleDescription(description);

    if (reducedMotion === "no-preference") {
      await expectPausedFade(tooltip);
      await tooltip.evaluate((node) => node.getAnimations()[0]?.finish());
    } else {
      await expect(tooltip).toHaveCSS("transition-duration", "0s");
    }

    await expect(tooltip).toHaveCSS("opacity", "1");
    await page.keyboard.press("Escape");
    await expect(button).toBeFocused();
    await expect(button).toHaveAccessibleDescription("");

    if (reducedMotion === "no-preference") {
      await expectPausedFade(tooltip);
      await expect(tooltip).toHaveAttribute("data-exiting");
      await tooltip.evaluate((node) => node.getAnimations()[0]?.finish());
    }

    await expect(tooltip).toHaveCount(0);
  });
}

for (const theme of ["light", "dark", "forest"]) {
  test("shortcut tooltips stay in the " + theme + " preview", async ({ page }) => {
    await page.goto("/keyboard-key");
    await selectExampleTheme(page, theme);
    const example = page.getByRole("region", { name: "Keyboard Key within Tooltip" });
    const buttons = example.getByRole("button", { name: "Search" });
    const tooltip = example.locator('[data-panda-theme="' + theme + '"]').getByRole("tooltip");

    await buttons.last().focus();

    for (const [index, keys] of [
      ["Command", "K", "Control", "K"],
      ["Command", "K"],
    ].entries()) {
      const button = buttons.nth(index);
      await page.keyboard.press(index === 0 ? "Shift+Tab" : "Tab");
      await expect(button).toBeFocused();
      await expect(tooltip.locator("kbd")).toHaveText(keys);
      await expect(button).toHaveAccessibleDescription(/Search shortcut/);
      await page.keyboard.press("Escape");
      await expect(tooltip).toHaveCount(0);
    }
  });
}
