import { expect, type Page } from "playwright/test";

export async function selectExampleTheme(page: Page, name: string) {
  const picker = page.getByRole("group", { name: "Example theme" });
  const radio = picker.getByRole("radio", { name });
  await expect(radio).toBeEnabled();
  await picker.getByText(name).click();
  await expect(radio).toBeChecked();
}
