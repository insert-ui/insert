import { expect, test } from "playwright/test";

test("selection, cancellation, drops and reset update the attachment list and status", async ({
  page,
}) => {
  await page.goto("/file-uploader");
  const demo = page.getByRole("region", { exact: true, name: "Drag and drop functionality" });
  const input = demo.locator('input[type="file"]');
  const status = demo.getByRole("status");
  await expect(status).toHaveText("Finished uploading File2.png", { timeout: 15_000 });
  await expect(input).toHaveAccessibleName("Upload files");
  await expect(input).toHaveAccessibleDescription(
    "Files can be up to 50 MB. Browse for files or drag them here",
  );
  await demo.getByRole("button", { name: "Clear files" }).click();
  await expect(status).toHaveText("All files cleared");
  const file = { buffer: Buffer.from("local"), mimeType: "image/png", name: "photo.png" };

  for (const open of [
    () => demo.getByText("Upload files", { exact: true }).click(),
    () => input.press("Enter"),
  ]) {
    const chooser = page.waitForEvent("filechooser");
    await open();
    await (await chooser).setFiles([file, { ...file, name: "other.png" }]);
    await expect(input).toBeFocused();
    await expect(status).toHaveText("Uploading photo.png, other.png");
  }

  const cancel = page.waitForEvent("filechooser");
  await input.press("Space");
  await (await cancel).setFiles([]);
  await expect(demo.getByRole("listitem")).toHaveCount(4);
  await demo.getByRole("button", { name: "Remove photo.png" }).first().press("Enter");
  await expect(input).toBeFocused();
  await expect(status).toHaveText("Removed photo.png");

  const again = page.waitForEvent("filechooser");
  await page.keyboard.press("Space");
  await (await again).setFiles(file);
  await expect(input).toBeFocused();
  await expect(status).toHaveText("Uploading photo.png");
  await expect(demo.getByRole("button", { name: "Remove photo.png" })).toHaveCount(2);

  const dataTransfer = await page.evaluateHandle(() => {
    const data = new DataTransfer();
    data.items.add(new File(["local"], "drop.pdf", { type: "application/pdf" }));

    return data;
  });

  await input.dispatchEvent("dragenter", { dataTransfer });
  await expect(status).toHaveText("Dragging 1 file");
  await input.dispatchEvent("dragleave", { dataTransfer });
  await expect(status).toHaveText("Cancelled dragging 1 file");
  await input.dispatchEvent("drop", { dataTransfer });
  await expect(status).toHaveText("Dropped and uploading drop.pdf");
  await expect(status).toContainText(/Finished uploading .*drop.pdf/);
  await expect(demo.getByRole("listitem")).toHaveCount(5);
  await demo.getByRole("button", { name: "Clear files" }).click();
  await expect(demo.getByRole("listitem")).toHaveCount(0);
  await expect(status).toHaveText("All files cleared");
});

test("the upload list includes files chosen before hydration", async ({ page }) => {
  const chunk = "**/assets/drag-and-drop-functionality-*.js";
  const scripts = Promise.withResolvers<void>();
  await page.route(chunk, async (route) => {
    await scripts.promise;
    await route.continue();
  });
  await page.goto("/file-uploader", { waitUntil: "domcontentloaded" });
  const demo = page.getByRole("region", { exact: true, name: "Drag and drop functionality" });
  await demo
    .locator('input[type="file"]')
    .setInputFiles({ buffer: Buffer.from("local"), mimeType: "image/png", name: "early.png" });
  scripts.resolve();
  await expect(demo.getByRole("button", { name: "Remove early.png" })).toBeVisible();
});
