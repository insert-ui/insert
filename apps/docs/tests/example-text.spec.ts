import { expect, test } from "playwright/test";

test("the email description keeps the instruction when the example is removed", async ({
  page,
}) => {
  await page.goto("/example-text");

  const example = page.getByText("alex@example.com", { exact: true });
  const field = page.getByRole("textbox", { name: "Work email address (required)" });
  const toggle = page.getByRole("checkbox", { name: "Show an example" });
  const instruction = "Use the address your employer gave you.";
  const description = instruction + " For example, alex@example.com";

  await expect(field).toHaveAccessibleDescription(description);
  await expect(example).toBeVisible();
  await expect(toggle).toBeEnabled();
  await field.focus();
  await page.keyboard.press("Tab");
  await expect(toggle).toBeFocused();
  await page.keyboard.press("Space");
  await expect(example).toBeHidden();
  await expect(field).toHaveAccessibleDescription(instruction);
  await page.keyboard.press("Space");
  await expect(field).toHaveAccessibleDescription(description);
});

test("the email field accepts input while the example toggle loads", async ({ page }) => {
  const chunk = "**/assets/describe-a-field-*.js";
  const pending = page.waitForRequest(chunk);
  const scripts = Promise.withResolvers<void>();

  await page.route(chunk, async (route) => {
    await scripts.promise;
    await route.continue();
  });
  await page.goto("/example-text", { waitUntil: "domcontentloaded" });
  await pending;

  const field = page.getByRole("textbox", { name: "Work email address (required)" });
  const toggle = page.getByRole("checkbox", { name: "Show an example" });

  await expect(page.getByRole("radio", { name: "Light" })).toBeEnabled();
  await expect(toggle).toBeDisabled();
  await field.fill("sam@example.org");
  scripts.resolve();
  await expect(toggle).toBeEnabled();
  await expect(field).toHaveValue("sam@example.org");
  await toggle.press("Space");
  await expect(toggle).not.toBeChecked();
  await expect(field).toHaveAccessibleDescription("Use the address your employer gave you.");
  await expect(field).toHaveValue("sam@example.org");
});
