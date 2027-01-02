import { expect, test } from "playwright/test";
import { selectExampleTheme } from "./select-example-theme.ts";

test("filter a group, select a component and clear the selection after navigation", async ({
  page,
}) => {
  await page.goto("/combobox");
  await selectExampleTheme(page, "Forest");
  const groups = page.getByRole("region", { exact: true, name: "Groups" });
  await expect(groups.locator('[data-panda-theme="forest"]')).toBeVisible();
  const field = groups.getByRole("combobox");
  await field.click();
  await field.fill("Bo");
  await expect(groups.getByRole("option")).toHaveText(["Box"]);
  await field.press("ArrowDown");
  await field.press("Enter");
  await expect(field).toHaveValue("Box");
  await field.clear();
  await field.blur();
  await expect(field).toHaveValue("");
  await page.getByRole("link", { exact: true, name: "Multiselect Combobox" }).first().click();
  const reset = page.getByRole("region", { exact: true, name: "Reset" });
  await expect(reset.locator('[data-panda-theme="forest"]')).toBeVisible();
  const selected = reset.getByRole("listbox", { name: "Selected components" });
  await expect(selected.getByRole("option")).toHaveCount(2);
  const search = reset.getByRole("combobox");
  await search.click();
  await search.fill("Box");
  await page.getByRole("option", { exact: true, name: "Box" }).click();
  await search.fill("Grid");
  await expect(reset.locator('[data-paste-element="FORM_PILL"]')).toHaveText([
    "Alert",
    "Anchor",
    "Box",
  ]);
  await page.getByRole("option", { exact: true, name: "Grid" }).click();
  await search.press("Escape");
  await expect(selected.getByRole("option")).toHaveText(["Alert", "Anchor", "Box", "Grid"]);
  await reset.getByRole("button", { name: "Clear selection" }).click();
  await expect(selected).toHaveCount(0);
});

test("date suggestions accept typing, selection and clearing", async ({ page }) => {
  await page.goto("/date-picker");

  for (const [label, query, choice] of [
    ["Return date format", "MMMM", "MMMM do yyyy"],
    ["Date range", "Cus", "Custom"],
  ] as const) {
    const field = page.getByRole("combobox", { name: label });
    await expect(field).toBeEnabled();
    await field.click();
    await field.selectText();
    await field.pressSequentially(query);
    await page.getByRole("option", { exact: true, name: choice }).click();
    await expect(field).toHaveValue(choice);
    await field.clear();
    await field.blur();
    await expect(field).toHaveValue("");
  }

  await expect(page.getByLabel("Start time", { exact: true })).toHaveCount(0);
});

test("application search offers destinations in Console and Segment", async ({ page }) => {
  await page.goto("/app-header");
  const configuration = page.getByLabel("Configuration", { exact: true });

  for (const app of ["Twilio Console", "Twilio Segment"]) {
    await configuration.selectOption({ label: app });
    const field = page.getByRole("combobox", { name: "Search application" });
    await field.click();
    await field.fill("sup");
    await page.getByRole("option", { exact: true, name: "Support" }).click();
    await expect(field).toHaveValue("Support");
    await field.clear();
    await field.blur();
  }
});
