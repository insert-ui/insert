import { expect, test } from "playwright/test";
import { selectExampleTheme } from "./select-example-theme.ts";

test("dismissible alerts move focus only after dismissal and restoration", async ({ page }) => {
  await page.goto("/box");
  await expect(page.getByRole("radio", { name: "Dark" })).toBeEnabled();
  await page.getByRole("link", { exact: true, name: "Alert" }).click();

  for (const [section, closeLabel, showLabel] of [
    ["Examples", "Dismiss alert", "Show contact preferences notice"],
    ["Dismissible", "Dismiss alert", "Show security options notice"],
    ["Internationalization", "Fermer l’alerte", "Afficher l’alerte"],
  ] as const) {
    const demo = page.getByRole("region", { exact: true, name: section });
    const dismiss = demo.getByRole("button", { name: closeLabel });
    const show = demo.getByRole("button", { name: showLabel });

    await expect(dismiss).toBeVisible();
    await expect(dismiss).not.toBeFocused();
    await dismiss.focus();

    for (const key of ["Enter", "Space"]) {
      await page.keyboard.press(key);
      await expect(show).toBeFocused();
      await page.keyboard.press(key);
      await expect(dismiss).toBeFocused();
    }
  }
});

test("the dismiss icon follows the button foreground in each theme", async ({ page }) => {
  await page.goto("/alert");
  const demo = page.getByRole("region", { name: "Dismissible" });
  const button = demo.getByRole("button", { name: "Dismiss alert" });
  const icon = button.locator("svg");

  async function buttonColor() {
    return button.evaluate(async (node) => {
      await Promise.all(node.getAnimations().map((animation) => animation.finished));

      return getComputedStyle(node).color;
    });
  }

  for (const theme of ["Light", "Dark", "Forest"]) {
    await selectExampleTheme(page, theme);
    await expect(demo.locator("[data-panda-theme]")).toHaveAttribute(
      "data-panda-theme",
      theme.toLowerCase(),
    );
    const initial = await buttonColor();

    await expect(icon).toHaveCSS("color", initial);
    await button.hover();
    await expect(button).not.toHaveCSS("color", initial);
    await expect(icon).toHaveCSS("color", await buttonColor());
    await page.mouse.down();
    await expect(icon).toHaveCSS("color", await buttonColor());
    await page.mouse.move(0, 0);
    await page.mouse.up();
  }
});
