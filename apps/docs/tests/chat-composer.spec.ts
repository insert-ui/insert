import { expect, test } from "playwright/test";
import { selectExampleTheme } from "./select-example-theme.ts";

for (const name of ["Support", "AI assistant"]) {
  test(
    name + " sends once with Enter or Send and leaves composition and modified Enter alone",
    async ({ page }) => {
      await page.goto("/chat-composer");
      const log = page.getByRole("log", { name });
      const example = page.locator("section").filter({ has: log }).last();
      const field = example.getByRole("textbox", { name: "Message" });
      await field.click();
      const entries = log.getByRole("listitem");
      const initial = await entries.count();
      await page.keyboard.type("First");
      await field.press("Shift+Enter");
      await page.keyboard.type("Second");
      await field.press("Control+Enter");
      await field.dispatchEvent("keydown", {
        code: "Enter",
        isComposing: true,
        key: "Enter",
        keyCode: 13,
      });
      await expect(entries).toHaveCount(initial);
      await field.press("Enter");
      await expect(entries).toHaveCount(initial + 1);
      await expect(entries.last()).toContainText("First");
      await expect(entries.last()).toContainText("Second");
      await expect(field).toHaveText("");
      await expect(field).toBeFocused();
      await page.keyboard.type("Another");
      await example.getByRole("button", { exact: true, name: "Send" }).click();
      await expect(entries).toHaveCount(initial + 2);
      await expect(entries.last()).toContainText("Another");
      await expect(field).toHaveText("");
    },
  );
}

for (const theme of ["Light", "Dark", "Forest"]) {
  test("AI chat history receives focus only when requested in " + theme, async ({ page }) => {
    await page.goto("/chat-composer");
    await selectExampleTheme(page, theme);
    const log = page.getByRole("log", { name: "AI assistant" });
    const example = page.locator("section").filter({ has: log }).last();
    const field = example.getByRole("textbox", { name: "Message" });
    const trigger = example.getByRole("button", { name: "More actions" });
    const history = page.getByRole("menuitem", { name: "Chat history" });

    await field.click();
    await page.keyboard.type("Keep this draft");
    await trigger.press("Enter");
    await expect(history).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(log).toBeFocused();
    await expect(field).toHaveText("Keep this draft");

    await trigger.press("Enter");
    await expect(history).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(trigger).toBeFocused();
    await expect(field).toHaveText("Keep this draft");
  });
}
