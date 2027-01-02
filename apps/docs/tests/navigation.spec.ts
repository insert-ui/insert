import { expect, test } from "playwright/test";
import { selectExampleTheme } from "./select-example-theme.ts";

test("navigate to Tokens while a Box example is still loading", async ({ page }) => {
  const errors: Array<Error> = [];
  const documents: Array<string> = [];
  page.on("pageerror", (error) => errors.push(error));
  page.on("request", (request) => {
    if (request.resourceType() === "document") {
      documents.push(new URL(request.url()).pathname);
    }
  });

  const example = "**/assets/about-box-*.js";
  const pending = page.waitForRequest(example);
  // Keep the example pending until Playwright closes the page.
  await page.route(example, () => {});
  await page.goto("/box");
  await pending;
  await page.getByRole("link", { exact: true, name: "Tokens" }).click();

  await expect(page.getByRole("searchbox", { name: "Search tokens" })).toBeEnabled();
  expect(documents).toEqual(["/box"]);
  expect(errors).toEqual([]);
});

test("the example theme follows keyboard selection and the token explorer", async ({ page }) => {
  await page.goto("/box");
  const picker = page.getByRole("group", { name: "Example theme" });
  const light = picker.getByRole("radio", { name: "Light" });
  const dark = picker.getByRole("radio", { name: "Dark" });
  const forest = picker.getByRole("radio", { name: "Forest" });

  await expect(light).toBeEnabled();
  await expect(light).toBeChecked();
  await light.press("ArrowRight");
  await expect(dark).toBeFocused();
  await expect(dark).toBeChecked();
  await expect(picker.getByRole("radio", { checked: true })).toHaveCount(1);

  await page.getByRole("link", { exact: true, name: "Tokens" }).click();
  const tokenTheme = page.getByRole("combobox", { name: "Token theme" });
  await expect(tokenTheme).toHaveValue("dark");
  await expect(dark).toBeChecked();
  await tokenTheme.selectOption("forest");
  await expect(forest).toBeChecked();
  await expect(
    page.getByRole("region", { name: "Live example" }).locator("[data-panda-theme]"),
  ).toHaveAttribute("data-panda-theme", "forest");
  await expect(page.locator("body")).toHaveAttribute("data-panda-theme", "docs");
});

for (const slug of ["box", "menu"]) {
  test("all " + slug + " demos use the theme selected while loading", async ({ page }) => {
    const example = "**/assets/about-" + slug + "-*.js";
    const pending = page.waitForRequest(example);
    const scripts = Promise.withResolvers<void>();
    await page.route(example, async (route) => {
      await scripts.promise;
      await route.continue();
    });

    await page.goto("/" + slug, { waitUntil: "domcontentloaded" });
    await pending;
    const demos = page.locator("main section > [data-panda-theme]");
    const count = await demos.count();
    expect(count).toBeGreaterThan(1);
    await selectExampleTheme(page, "Forest");
    scripts.resolve();

    await expect(page.locator('main section > [data-panda-theme="forest"]')).toHaveCount(count);
  });
}
