import { expect, test } from "playwright/test";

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
