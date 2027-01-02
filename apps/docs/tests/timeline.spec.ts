import { expect, test } from "playwright/test";

test("Load more moves focus to the first new event when the button disappears", async ({
  page,
}) => {
  await page.goto("/box");
  await expect(page.getByRole("radio", { name: "Dark" })).toBeEnabled();
  await page.getByRole("link", { exact: true, name: "Timeline" }).click();
  const demo = page.getByRole("region", { exact: true, name: "Load more" });
  const events = demo.getByRole("listitem");
  const button = demo.getByRole("button", { name: "Load more" });
  await expect(events).toHaveCount(3);
  await expect(demo.locator(":focus")).toHaveCount(0);
  await button.focus();

  for (let count = 6; count <= 30; count += 3) {
    await expect(button).toBeFocused();
    await page.keyboard.press(count % 6 === 0 ? "Enter" : "Space");
    await expect(events).toHaveCount(count);
  }

  await expect(button).toHaveCount(0);
  const firstNewEvent = events.nth(27);
  await expect(firstNewEvent).toContainText("August 28, 2024");
  await expect(firstNewEvent).toHaveAttribute("tabindex", "-1");
  await expect(firstNewEvent).toBeFocused();
});
