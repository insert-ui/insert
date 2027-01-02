import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { lightTheme } from "../../tokens/index.ts";
import { TimePicker } from "./index.ts";

test("native entry validates, submits and resets the labelled time", async () => {
  const ref = createRef<HTMLInputElement>();
  const change = vi.fn();
  const blur = vi.fn();
  const attributes = { id: "start", step: 1, type: "text" };
  render(
    <form>
      <label htmlFor="start">Start time</label>
      <TimePicker
        {...attributes}
        aria-describedby="hours"
        autoComplete="off"
        max="17:00"
        min="09:00"
        name="start"
        onBlur={blur}
        onChange={change}
        ref={ref}
        required
      />
      <span id="hours">Office hours only</span>
      <TimePicker aria-label="Break" defaultValue="12:00" disabled name="break" />
      <TimePicker aria-label="End" name="end" readOnly value="17:00" />
    </form>,
  );
  const field = ref.current!;
  await page.getByText("Start time").click();
  expect(field).toHaveFocus();
  expect(field).toHaveAccessibleDescription("Office hours only");
  expect(field.type).toBe("time");
  expect(field).not.toHaveAttribute("step");
  expect(field.autocomplete).toBe("off");
  expect(field.validity.valueMissing).toBe(true);
  await userEvent.fill(field, "08:59");
  expect(field.validity.rangeUnderflow).toBe(true);
  await userEvent.fill(field, "17:01");
  expect(field.validity.rangeOverflow).toBe(true);
  await userEvent.fill(field, "13:30");
  expect(change).toHaveBeenCalled();
  expect(field.form!.checkValidity()).toBe(true);
  expect([...new FormData(field.form!)]).toEqual([
    ["start", "13:30"],
    ["end", "17:00"],
  ]);
  await userEvent.keyboard("{ArrowUp}");
  expect(field.value).not.toBe("13:30");
  field.blur();
  expect(blur).toHaveBeenCalled();
  field.form!.reset();
  expect(field.value).toBe("");
});

test("hidden times take no space with a display override", () => {
  const root = render(
    <div>
      <TimePicker aria-label="Hidden" display="block" hidden />
    </div>,
  );

  expect(root.getBoundingClientRect().height).toBe(0);
  expect(root.querySelector("input")).not.toBeVisible();
});

for (const variant of ["default", "inverse"] as const) {
  test(variant + " supports field markers, invalid styles and consumer overrides", async () => {
    const ref = createRef<HTMLInputElement>();
    const element = variant === "inverse" ? "MEETING" : undefined;
    render(
      <TimePicker
        _focus={{ fontWeight: "fontWeightBold" }}
        aria-label="Meeting"
        className="meeting"
        element={element}
        hasError
        paddingRight="space0"
        ref={ref}
        style={{ letterSpacing: "2px" }}
        variant={variant}
      />,
    );
    const field = ref.current!;
    const marker = element ?? "TIMEPICKER";
    expect(field).toHaveAttribute("data-paste-element", marker + "_ELEMENT");
    expect(field.parentElement).toHaveAttribute("data-paste-element", marker);

    if (variant === "inverse") {
      expect(computed(field, "color-scheme")).toBe("dark");
    }

    expect(field).toHaveClass("meeting");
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
