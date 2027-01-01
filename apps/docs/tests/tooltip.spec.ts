import { expect, type Locator, test } from "playwright/test";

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
    await button.scrollIntoViewIfNeeded();
    await page.locator("#source-migrating-from-paste").focus();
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

    await page.keyboard.press("Shift+Tab");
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
