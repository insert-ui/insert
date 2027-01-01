import { createRef, useState } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { lightTheme } from "../../tokens/index.ts";
import { Box } from "../box/index.ts";
import { Input, InputElement } from "./index.ts";

const labels = { i18nStepDownLabel: "decrementar", i18nStepUpLabel: "incrementar" };

test("native validation, labels, autofill hints and form values reach the same field", async () => {
  const ref = createRef<HTMLInputElement>();
  const form = createRef<HTMLFormElement>();
  const change = vi.fn();
  render(
    <form ref={form}>
      <label htmlFor="email">Work email</label>
      <Input
        aria-describedby="help"
        autoComplete="email"
        id="email"
        name="email"
        onChange={change}
        ref={ref}
        required
        type="email"
      />
      <span id="help">Company address</span>
      <Input insertAfter="hidden suffix" name="id" type="hidden" value="123" />
      <Input aria-label="Notes" name="notes" readOnly value="copy" />
      <Input aria-label="Off" defaultValue="ignored" disabled name="off" />
      <Input aria-label="Date" defaultValue="2026-05-31" name="date" type="date" />
      <Input aria-label="Time" defaultValue="12:45" name="time" type="time" />
    </form>,
  );
  await page.getByText("Work email").click();
  const field = ref.current!;
  expect(field).toHaveFocus();
  expect(field).toHaveAccessibleDescription("Company address");
  expect(field.autocomplete).toBe("email");
  expect(field.validity.valueMissing).toBe(true);
  await userEvent.fill(field, "invalid");
  expect(field.validity.typeMismatch).toBe(true);
  await userEvent.fill(field, "a@example.org");
  expect(change).toHaveBeenCalledTimes(2);
  expect(form.current!.checkValidity()).toBe(true);
  expect([...new FormData(form.current!)]).toEqual([
    ["email", "a@example.org"],
    ["id", "123"],
    ["notes", "copy"],
    ["date", "2026-05-31"],
    ["time", "12:45"],
  ]);
  await userEvent.keyboard("{Tab}");
  await expect.element(page.getByRole("textbox", { name: "Notes" })).toHaveFocus();
});

test("hidden fields and their add-ons take no space", () => {
  const root = render(
    <div>
      <Input
        {...labels}
        display="block"
        hidden
        insertAfter="units"
        insertBefore="prefix"
        type="number"
      />
      <Input display="block" insertAfter="suffix" type="hidden" />
      <InputElement display="block" hidden />
      <InputElement display="block" type="hidden" />
    </div>,
  );

  expect(root.getBoundingClientRect().height).toBe(0);
  expect(root.querySelectorAll("input")).toHaveLength(4);
});

for (const variant of ["default", "inverse"] as const) {
  test(variant + " input styles, affixes, errors and overrides", async () => {
    const ref = createRef<HTMLInputElement>();

    render(
      <Input
        _focus={{ fontWeight: "fontWeightBold" }}
        aria-label="Amount"
        className="amount"
        hasError
        insertAfter="USD"
        insertBefore="$"
        paddingRight="space0"
        ref={ref}
        variant={variant}
      />,
    );

    const field = ref.current!;
    const frame = field.parentElement!;
    expect(frame.textContent).toBe("$USD");
    expect(field).toHaveAttribute("aria-invalid", "true");
    expect(field).toHaveClass("amount");
    expect(computed(field, "padding-right")).toBe("0px");
    expect(computed(field, "margin")).toBe("0px");
    expect(computed(frame, "box-shadow")).toBe(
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
  test(variant + " disabled, read-only and continuous quantities have no step actions", () => {
    const root = render(
      <div>
        <Input aria-label="Disabled" disabled type="number" variant={variant} />
        <Input aria-label="Fixed" readOnly type="number" variant={variant} />
        <Input aria-label="Any" step="any" type="number" variant={variant} />
      </div>,
    );

    expect(root.querySelector("button")).toBeNull();
    const [disabled, fixed] = root.querySelectorAll("input");
    expect(disabled).toBeDisabled();
    expect(computed(disabled!, "color")).toBe(
      resolve(
        "color",
        lightTheme.textColors[
          variant === "inverse" ? "colorTextInverseWeakest" : "colorTextWeaker"
        ],
      ),
    );
    expect(fixed).toHaveAttribute("readonly");
  });
}

test("number buttons follow native steps, arrow keys, one-sided limits and reset", async () => {
  const ref = createRef<HTMLInputElement>();
  render(
    <form>
      <Input
        {...labels}
        aria-label="Price"
        defaultValue="0.1"
        min="0.1"
        ref={ref}
        step="0.1"
        type="number"
      />
      <button type="reset">Reset</button>
    </form>,
  );
  const down = page.getByRole("button", { name: "decrementar" });
  const up = page.getByRole("button", { name: "incrementar" });
  await expect.element(down).not.toBeInTheDocument();
  await userEvent.keyboard("{Tab}{Tab}");
  await expect.element(up).toHaveFocus();
  await userEvent.keyboard("{Enter}");
  expect(ref.current).toHaveValue(0.2);
  expect(ref.current).toHaveFocus();
  await userEvent.keyboard("{ArrowUp}");
  expect(ref.current).toHaveValue(0.3);
  await userEvent.keyboard("{Tab}{Tab}");
  await expect.element(down).toHaveFocus();
  await userEvent.keyboard(" ");
  expect(ref.current).toHaveValue(0.2);
  await page.getByText("Reset").click();
  expect(ref.current).toHaveValue(0.1);
  await expect.element(down).not.toBeInTheDocument();
});

test("controlled steps report one change and respect a new value from the app", async () => {
  const change = vi.fn();

  function Quantity() {
    const [value, setValue] = useState("2");

    return (
      <>
        <Input
          {...labels}
          aria-label="Count"
          max={3}
          min={1}
          onChange={(event) => {
            change(event.target.value);
            setValue(event.target.value);
          }}
          type="number"
          value={value}
        />
        <button onClick={() => setValue("1")} type="button">
          Start over
        </button>
      </>
    );
  }

  render(<Quantity />);
  const up = page.getByRole("button", { name: "incrementar" });
  await up.click();
  expect(change).toHaveBeenCalledExactlyOnceWith("3");
  await expect.element(up).not.toBeInTheDocument();
  await page.getByText("Start over").click();
  await expect.element(up).toBeVisible();
  await expect.element(page.getByRole("button", { name: "decrementar" })).not.toBeInTheDocument();
});

test("InputElement keeps native focus and supports style overrides without a frame", async () => {
  const ref = createRef<HTMLInputElement>();
  render(
    <InputElement
      aria-label="Search"
      display="block"
      padding="space0"
      ref={ref}
      style={{ fontSize: "21px" }}
      type="search"
    />,
  );
  await userEvent.keyboard("{Tab}");
  expect(ref.current).toHaveFocus();
  expect(computed(ref.current!, "display")).toBe("block");
  expect(computed(ref.current!, "padding")).toBe("0px");
  expect(computed(ref.current!, "font-size")).toBe("21px");
});

test("a controlled field keeps the buttons in sync when the app rejects a step", async () => {
  const ref = createRef<HTMLInputElement>();
  const change = vi.fn();

  render(
    <Input
      {...labels}
      aria-label="Count"
      max={2}
      min={0}
      onChange={change}
      ref={ref}
      type="number"
      value="1"
    />,
  );
  const up = page.getByRole("button", { name: "incrementar" });
  await up.click();
  expect(change).toHaveBeenCalledOnce();
  expect(ref.current).toHaveValue(1);
  await expect.element(up).toBeVisible();
});

test("responsive display hides the whole number field and restores the controls in one row", async () => {
  await page.viewport(375, 600);

  const field = render(
    <Input
      {...labels}
      aria-label="Amount"
      data-target
      defaultValue="1"
      display={{ base: "none", md: "block" }}
      insertAfter="Optional"
      insertBefore="$"
      type="number"
    />,
  );

  const prefix = page.getByText("$", { exact: true });
  const suffix = page.getByText("Optional");
  const up = page.getByRole("button", { name: "incrementar" });
  const down = page.getByRole("button", { name: "decrementar" });

  expect(field.parentElement!.getClientRects()).toHaveLength(0);
  await expect.element(prefix).not.toBeVisible();
  await expect.element(suffix).not.toBeVisible();
  await expect.element(up).not.toBeInTheDocument();
  await expect.element(down).not.toBeInTheDocument();

  await page.viewport(1100, 600);
  await expect.element(prefix).toBeVisible();
  await expect.element(suffix).toBeVisible();
  await expect.element(up).toBeVisible();
  await expect.element(down).toBeVisible();

  const bounds = field.getBoundingClientRect();
  expect(prefix.element().getBoundingClientRect().right).toBe(bounds.left);
  expect(suffix.element().getBoundingClientRect().top).toBe(bounds.top);

  for (const button of [up, down]) {
    const rect = button.element().getBoundingClientRect();
    expect(rect.left).toBe(bounds.right);
    expect(rect.bottom).toBeLessThanOrEqual(bounds.bottom);
  }

  await up.click();
  expect(field).toHaveValue(2);
  await down.click();
  expect(field).toHaveValue(1);
});

test("a later display override keeps the default grid stretch below its breakpoint", async () => {
  await page.viewport(375, 600);

  const grid = render(
    <Box display="grid" gridTemplateColumns="repeat(3, minmax(0, 1fr))" gridTemplateRows="150px">
      <Input aria-label="Default" />
      <Input aria-label="Object" display={{ md: "none" }} insertAfter="USD" />
      <Input aria-label="Array" display={[null, null, "none"]} insertBefore="$" />
    </Box>,
  );

  const heights = () =>
    [...grid.querySelectorAll("input")].map((field) => field.parentElement!.offsetHeight);

  expect(heights()).toEqual([150, 150, 150]);
  await page.viewport(1100, 600);
  expect(heights()).toEqual([150, 0, 0]);
});

test("fieldset changes hide number buttons except inside the first legend", async () => {
  const ref = createRef<HTMLFieldSetElement>();

  render(
    <fieldset ref={ref}>
      <legend>
        <Input {...labels} aria-label="Limit" defaultValue="5" type="number" />
      </legend>
      <Input {...labels} aria-label="Count" defaultValue="5" type="number" />
    </fieldset>,
  );

  const fieldset = ref.current!;
  const buttons = page.getByRole("button");

  expect(buttons.elements().length).toBe(4);
  fieldset.disabled = true;
  expect(buttons.elements().length).toBe(2);
  await page.getByRole("button", { name: "incrementar" }).click();
  await expect.element(page.getByRole("spinbutton", { name: "Limit" })).toHaveValue(6);
  fieldset.disabled = false;
  expect(buttons.elements().length).toBe(4);
});

test("equivalent decimal values hide the step at each bound", async () => {
  const field = render(
    <Input {...labels} aria-label="Amount" data-target max="1000" min="0" type="number" />,
  );

  const buttons = page.getByRole("button");
  const visible = () => buttons.elements().map((button) => button.getAttribute("aria-label"));

  expect(visible()).toEqual(["incrementar", "decrementar"]);
  await userEvent.fill(field, "1000.0");
  expect(visible()).toEqual(["decrementar"]);
  await userEvent.fill(field, "0.0");
  expect(visible()).toEqual(["incrementar"]);
  await userEvent.clear(field);
  expect(visible()).toEqual(["incrementar", "decrementar"]);
});

function Quantity() {
  const [reset, setReset] = useState(false);

  return (
    <form onReset={() => setReset(true)}>
      <Input {...labels} aria-label="Count" defaultValue="0" max="1" min="0" type="number" />
      <button type="reset">{reset ? "Reset again" : "Reset"}</button>
    </form>
  );
}

test("reset restores step availability when the reset handler rerenders the field", async () => {
  render(<Quantity />);
  const up = page.getByRole("button", { name: "incrementar" });

  await up.click();
  await expect.element(up).not.toBeInTheDocument();
  await page.getByText("Reset").click();
  await expect.element(page.getByRole("spinbutton")).toHaveValue(0);
  await expect.element(up, { timeout: 1000 }).toBeVisible();
});
