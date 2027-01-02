import { expect, test } from "playwright/test";
import { selectExampleTheme } from "./select-example-theme.ts";

test("token cards keep Copy and contrast pairs separate in the keyboard order", async ({
  page,
}) => {
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/tokens");
  await selectExampleTheme(page, "Forest");

  const copy = page.getByRole("button", { exact: true, name: "Copy colorText" });
  const card = page.getByRole("listitem").filter({ has: copy }).getByRole("article");
  await expect(card).toHaveAccessibleName("colorText");
  await expect(card).toHaveJSProperty("tabIndex", -1);
  await expect(card).toContainText("#14301f");
  await expect(card).toContainText("var(--text-colors-color-text)");

  await copy.press("Enter");
  await expect(card.getByRole("status")).toHaveText("Copied");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("colorText");
  await page.keyboard.press("Tab");
  const pairs = card.getByRole("button", { name: /Light theme contrast pairs/ });
  await expect(pairs).toBeFocused();
  await page.keyboard.press("Space");
  await expect(pairs).toHaveAttribute("aria-expanded", "true");
  await expect(card).toContainText("colorBackgroundBody");
  await page.keyboard.press("Enter");
  await expect(pairs).toHaveAttribute("aria-expanded", "false");
  await expect(card).not.toContainText("colorBackgroundBody");
});
