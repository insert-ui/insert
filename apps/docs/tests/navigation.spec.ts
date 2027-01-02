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

test("the last guide is reachable without scrolling the Box article", async ({ page }) => {
  await page.setViewportSize({ height: 800, width: 1140 });
  await page.goto("/box");
  const navigation = page.getByRole("navigation", { name: "Documentation" });
  const guides = navigation.getByRole("link");
  const last = guides.last();
  await expect(navigation.locator('[aria-current="page"]')).toHaveText("Box");

  await guides.first().hover();
  await page.mouse.wheel(0, await navigation.evaluate((nav) => nav.scrollHeight));
  await expect(last).toBeInViewport({ ratio: 1 });
  expect(await page.evaluate(() => window.scrollY)).toBe(0);

  await guides.first().focus();
  const count = await guides.count();

  for (let index = 1; index < count; index++) {
    await page.keyboard.press("Tab");
  }

  await expect(last).toBeFocused();
  await expect(last).toBeInViewport({ ratio: 1 });
  expect(await page.evaluate(() => window.scrollY)).toBe(0);
  await page.keyboard.press("Enter");
  await expect(last).toHaveAttribute("aria-current", "page");
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("skip, section and guide links have native destinations", async ({ page }) => {
    await page.setViewportSize({ height: 800, width: 1440 });
    await page.goto("/box");
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("main")).toBeFocused();

    const sections = page.getByRole("navigation", { name: "On this page" });
    await sections.getByRole("link", { name: "API" }).click();
    await expect(page.locator("#api")).toBeInViewport();
    await page.getByRole("link", { exact: true, name: "Text props" }).click();
    await expect(page).toHaveURL(/\/text#props$/);
    await expect(page.locator("#props")).toBeInViewport();
  });
});

test("mobile guide navigation preserves the account example theme", async ({ page }) => {
  await page.setViewportSize({ height: 800, width: 375 });
  await page.goto("/box");
  await selectExampleTheme(page, "Dark");
  const navigation = page.getByRole("navigation", { name: "Documentation" });
  await navigation.getByRole("link", { name: "Tokens" }).click();
  const email = page.getByRole("link", { name: "Email Jordan" });
  await expect(email).toHaveAttribute("href", "mailto:jordan@example.com");
  const dark = page.getByRole("radio", { name: "Dark" });
  await expect(dark).toBeChecked();
  await dark.press("Tab");
  await expect(email).toBeFocused();
  await expect(email).toBeInViewport();
  await expect(page.getByRole("navigation", { name: "On this page" })).toBeHidden();
});
