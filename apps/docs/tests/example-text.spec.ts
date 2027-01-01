import { expect, test } from "playwright/test";

test("the email description keeps the instruction when the example is removed", async ({
  page,
}) => {
  await page.goto("/example-text");
  await expect(page.getByRole("radio", { name: "Light" })).toBeEnabled();

  const example = page.getByText("alex@example.com", { exact: true });
  const field = page.getByRole("textbox", { name: "Work email address (required)" });
  const toggle = page.getByRole("checkbox", { name: "Show an example" });
  const instruction = "Use the address your employer gave you.";
  const description = instruction + " For example, alex@example.com";

  await expect(field).toHaveAccessibleDescription(description);
  await expect(example).toBeVisible();
  await field.focus();
  await page.keyboard.press("Tab");
  await expect(toggle).toBeFocused();
  await page.keyboard.press("Space");
  await expect(example).toBeHidden();
  await expect(field).toHaveAccessibleDescription(instruction);
  await page.keyboard.press("Space");
  await expect(field).toHaveAccessibleDescription(description);
});
