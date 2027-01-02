import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { lightTheme } from "../../tokens/index.ts";
import { Input } from "../input/index.ts";
import { DatePicker } from "./index.ts";

test("the labelled date uses native validation, autofill, events, submission and reset", async () => {
  const ref = createRef<HTMLInputElement>();
  const change = vi.fn();
  const blur = vi.fn();
  render(
    <form>
      <label htmlFor="birthday">Birthday</label>
      <DatePicker
        aria-describedby="hint"
        autoComplete="bday"
        id="birthday"
        max="2024-12-31"
        min="2000-01-01"
        name="birthday"
        onBlur={blur}
        onChange={change}
        ref={ref}
        required
      />
      <span id="hint">Enter your date of birth</span>
      <DatePicker aria-label="Fixed" defaultValue="2021-01-02" name="fixed" readOnly />
      <DatePicker aria-label="Disabled" defaultValue="2022-01-01" disabled name="disabled" />
    </form>,
  );
  const field = ref.current!;
  await page.getByText("Birthday").click();
  expect(field).toHaveFocus();
  expect(field.type).toBe("date");
  expect(field.autocomplete).toBe("bday");
  expect(field).toHaveAccessibleDescription("Enter your date of birth");
  expect(field.validity.valueMissing).toBe(true);
  await userEvent.fill(field, "1999-12-31");
  expect(field.validity.rangeUnderflow).toBe(true);
  await userEvent.fill(field, "2025-01-01");
  expect(field.validity.rangeOverflow).toBe(true);
  await userEvent.fill(field, "2024-02-29");
  expect(change).toHaveBeenCalled();
  expect(field.form!.checkValidity()).toBe(true);
  expect([...new FormData(field.form!)]).toEqual([
    ["birthday", "2024-02-29"],
    ["fixed", "2021-01-02"],
  ]);
  await userEvent.keyboard("{ArrowUp}");
  expect(field.value).not.toBe("2024-02-29");
  field.blur();
  expect(blur).toHaveBeenCalled();
  field.form!.reset();
  expect(field.value).toBe("");
});

test("hidden dates take no space even with a display override", () => {
  const field = render(<DatePicker aria-label="Hidden" data-target display="block" hidden />);
  expect(field).not.toBeVisible();
  expect(field.parentElement!.offsetHeight).toBe(0);
});

for (const variant of ["default", "inverse"] as const) {
  test(variant + " preserves date limits, error styles and consumer overrides", async () => {
    const ref = createRef<HTMLInputElement>();
    render(
      <DatePicker
        _focus={{ fontWeight: "fontWeightBold" }}
        aria-label="Start"
        className="start"
        hasError
        paddingRight="space0"
        ref={ref}
        style={{ letterSpacing: "2px" }}
        variant={variant}
      />,
    );
    const field = ref.current!;
    expect(field.max).toBe("9999-12-31");

    if (variant === "inverse") {
      expect(computed(field, "color-scheme")).toBe("dark");
    }

    expect(field).toHaveClass("start");
    expect(field).toHaveAttribute("aria-invalid", "true");
    expect(computed(field, "margin")).toBe("0px");
    expect(computed(field, "padding-right")).toBe("0px");
    expect(computed(field, "letter-spacing")).toBe("2px");
    expect(computed(field.parentElement!, "box-shadow")).toBe(
      resolve(
        "box-shadow",
        lightTheme.boxShadows[
          variant === "inverse" ? "shadowBorderErrorWeak" : "shadowBorderError"
        ],
      ),
    );
    await userEvent.keyboard("{Tab}");
    expect(field).toHaveFocus();
    expect(computed(field, "font-weight")).toBe(lightTheme.fontWeights.fontWeightBold);
  });
}

test("date markers identify the frame and control without changing ordinary inputs", () => {
  const root = render(
    <div>
      <DatePicker aria-label="Default" />
      <DatePicker aria-label="Custom" element="CUSTOM_DATE" variant="inverse" />
      <Input aria-label="Ordinary" />
    </div>,
  );

  const [date, custom, ordinary] = root.querySelectorAll("input");
  expect(date).toHaveAttribute("data-paste-element", "DATEPICKER_ELEMENT");
  expect(date!.parentElement).toHaveAttribute("data-paste-element", "DATEPICKER");
  expect(custom).toHaveAttribute("data-paste-element", "CUSTOM_DATE_ELEMENT");
  expect(custom!.parentElement).toHaveAttribute("data-paste-element", "CUSTOM_DATE");
  expect(ordinary!.closest("[data-paste-element]")).toBeNull();
});
