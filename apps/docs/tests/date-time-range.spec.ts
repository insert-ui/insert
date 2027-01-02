import { expect, test } from "playwright/test";

for (const [guide, preset] of [
  ["date-picker", "Last 30 days"],
  ["time-picker", "Last 7 days"],
] as const) {
  test(guide + " keeps the preset on Enter and accepts a custom range", async ({ page }) => {
    await page.goto("/" + guide);

    const demo = page.getByRole("region", { name: "Select a date and time range" });
    const range = demo.getByLabel("Date range");
    const navigations: Array<string> = [];
    page.on("request", (request) => {
      if (request.isNavigationRequest()) {
        navigations.push(request.url());
      }
    });

    await range.fill(preset);
    await range.press("Escape");
    await range.press("Enter");
    await expect(range).toHaveValue(preset);
    await range.fill("Custom");

    const fields = [
      ["Start date", "2027-01-01"],
      ["Start time", "13:30"],
      ["End date", "2027-01-02"],
      ["End time", "14:30"],
    ] as const;

    for (const [label, value] of fields) {
      const field = demo.getByLabel(label, { exact: true });
      await expect(field).toHaveAccessibleDescription(
        "Use your local time zone for both dates and times.",
      );
      await field.fill(value);
    }

    const submitted = await demo
      .locator("form")
      .evaluate((form: HTMLFormElement) => [...new FormData(form).values()]);

    expect(submitted).toEqual(["Custom", ...fields.map(([, value]) => value)]);
    expect(navigations).toEqual([]);
  });
}
