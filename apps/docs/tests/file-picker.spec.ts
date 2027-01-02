import { expect, test } from "playwright/test";

test("the label, action and keyboard open the same file input", async ({ page }) => {
  await page.goto("/file-picker");
  const demo = page.getByRole("region", { exact: true, name: "Default File Picker" });
  const input = demo.locator('input[type="file"]');

  await expect(input).toHaveAccessibleName("Profile picture Upload a file");

  for (const [name, activate] of [
    ["label.png", () => demo.getByText("Profile picture", { exact: true }).click()],
    ["action.png", () => demo.getByText("Upload a file", { exact: true }).click()],
    ["keyboard.png", () => input.press("Space")],
  ] as const) {
    const chooser = page.waitForEvent("filechooser");
    await activate();
    await (await chooser).setFiles({ buffer: Buffer.from("picture"), mimeType: "image/png", name });
    await expect(input).toBeFocused();
    await expect(input).toHaveAccessibleDescription("Please upload an image. " + name);
    await expect(demo.getByText(name, { exact: true })).toBeVisible();
  }
});

test("a file chosen before hydration keeps its visible name", async ({ page }) => {
  const chunk = "**/assets/default-file-picker-*.js";
  const pending = page.waitForRequest(chunk);
  const scripts = Promise.withResolvers<void>();

  await page.route(chunk, async (route) => {
    await scripts.promise;
    await route.continue();
  });
  await page.goto("/file-picker", { waitUntil: "domcontentloaded" });
  await pending;

  const demo = page.getByRole("region", { exact: true, name: "Default File Picker" });
  const input = demo.locator('input[type="file"]');

  await input.setInputFiles({
    buffer: Buffer.from("photo"),
    mimeType: "image/png",
    name: "profile.png",
  });
  scripts.resolve();
  await expect(demo.getByText("profile.png", { exact: true })).toBeVisible();
  await expect(input).toHaveAccessibleDescription("Please upload an image. profile.png");
});
