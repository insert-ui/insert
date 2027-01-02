import { expect, test } from "playwright/test";

test("the built guide loads Monaco locally and checks TypeScript after navigation", async ({
  baseURL,
  page,
}) => {
  const workers: Array<string> = [];
  const requests: Array<string> = [];
  page.on("worker", (worker) => workers.push(worker.url()));
  page.on("request", (request) => requests.push(request.url()));
  await page.goto("/box");
  const link = page.getByRole("link", { exact: true, name: "Editable Code Block" });
  await expect(link).toBeVisible();
  expect(requests.some((url) => url.includes("/monaco-"))).toBe(false);
  await link.click();
  const demo = page.getByRole("region", { exact: true, name: "Syntax errors" });
  const field = demo.getByRole("textbox", { name: "Syntax error example" });
  await expect(field).toBeVisible({ timeout: 15_000 });
  await expect(
    page.getByRole("textbox", { name: "Custom inline error example" }),
  ).toHaveAccessibleDescription("Use a string for the user ID.");
  const error = demo.locator(".squiggly-error");
  await expect(error.first()).toBeVisible({ timeout: 15_000 });
  await field.press("Control+a");
  await page.keyboard.insertText("const Three = 3;");
  await expect(error).toHaveCount(0);
  expect(workers.some((url) => url.includes("/ts.worker-"))).toBe(true);
  expect(workers.some((url) => url.includes("/editor.worker-"))).toBe(true);
  expect(workers.every((url) => url.startsWith(baseURL + "/"))).toBe(true);
  expect(
    requests.filter(
      (url) => /^https?:/.test(url) && !url.startsWith(baseURL + "/") && url.includes("monaco"),
    ),
  ).toEqual([]);
});
