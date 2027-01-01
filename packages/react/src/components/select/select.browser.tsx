import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { lightTheme } from "../../tokens/index.ts";
import { Label } from "../label/index.ts";
import { Option, OptionGroup, Select, SelectElement } from "./index.ts";

test("a required picker skips disabled choices and submits the selected value", async () => {
  const change = vi.fn();
  const select = createRef<HTMLSelectElement>();
  const form = createRef<HTMLFormElement>();
  render(
    <form ref={form}>
      <Label htmlFor="country">Pays</Label>
      <Select
        aria-describedby="hint"
        autoComplete="country"
        defaultValue=""
        id="country"
        lang="fr"
        name="country"
        onChange={(event) => change(event.currentTarget.value)}
        ref={select}
        required
      >
        <Option disabled value="">
          Choisir
        </Option>
        <OptionGroup disabled label="Europe">
          <Option value="FR">France</Option>
        </OptionGroup>
        <Option value="CA">Canada</Option>
      </Select>
      <span id="hint">Pays de résidence</span>
      <Select aria-label="Currency" disabled name="currency">
        <Option value="CAD">Dollar</Option>
      </Select>
      <button type="reset">Reset</button>
    </form>,
  );
  const field = page.getByRole("combobox", { name: "Pays" });
  await expect.element(field).toHaveAccessibleDescription("Pays de résidence");
  expect(select.current?.autocomplete).toBe("country");
  expect(select.current?.lang).toBe("fr");
  expect(form.current?.checkValidity()).toBe(false);
  await userEvent.keyboard("{Tab}{ArrowDown}");
  await expect.element(field).toHaveFocus();
  expect(change).toHaveBeenCalledWith("CA");
  expect(form.current?.checkValidity()).toBe(true);
  expect([...new FormData(form.current!)]).toEqual([["country", "CA"]]);
  await userEvent.keyboard("{Tab}{Enter}");
  expect(select.current?.value).toBe("");
});

test("multiple selection uses native rows, groups and repeated form entries", async () => {
  const form = createRef<HTMLFormElement>();
  const list = createRef<HTMLSelectElement>();
  const group = createRef<HTMLOptGroupElement>();
  const option = createRef<HTMLOptionElement>();
  render(
    <form ref={form}>
      <Select
        aria-label="Clients"
        defaultValue={["mail", "web"]}
        multiple
        name="client"
        ref={list}
        size={3}
      >
        <OptionGroup fontStyle="italic" label="Applications" ref={group}>
          <Option paddingLeft="space60" ref={option} value="mail">
            Mail
          </Option>
          <Option value="chat">Chat</Option>
        </OptionGroup>
        <Option value="web">Web</Option>
      </Select>
    </form>,
  );
  await userEvent.keyboard("{Tab}{Tab}");
  expect(list.current).not.toBe(document.activeElement);
  expect(computed(option.current!, "background-color")).not.toBe(
    computed(list.current!.options[1]!, "background-color"),
  );
  expect(list.current?.size).toBe(3);
  expect(form.current?.querySelector("svg")).toBeNull();
  expect(group.current?.label).toBe("Applications");
  expect(computed(group.current!, "font-style")).toBe("italic");
  expect(computed(option.current!, "padding-left")).toBe(
    resolve("padding-left", lightTheme.spacings.space60),
  );
  expect(new FormData(form.current!).getAll("client")).toEqual(["mail", "web"]);
});

for (const variant of ["default", "inverse"] as const) {
  const inverse = variant === "inverse";
  test(variant + " error, focus and affixes", async () => {
    const root = render(
      <Select
        aria-label="Number"
        dir={inverse ? "rtl" : "ltr"}
        element="PHONE"
        hasError
        insertAfter="ext"
        insertBefore="+1"
        variant={variant}
      >
        <Option value="1">555</Option>
      </Select>,
    );

    const frame = root.querySelector('[data-paste-element="PHONE"]')!;
    const field = page.getByRole("combobox").element();
    expect(field.getAttribute("aria-invalid")).toBe("true");
    expect(field.getAttribute("data-paste-element")).toBe("PHONE_ELEMENT");
    expect(frame.textContent).toBe("+1555ext");
    expect(computed(field, "background-color")).toBe(
      resolve(
        "background-color",
        inverse
          ? lightTheme.backgroundColors.colorBackgroundInverse
          : lightTheme.backgroundColors.colorBackgroundBody,
      ),
    );
    expect(computed(frame, "box-shadow")).toBe(
      resolve(
        "box-shadow",
        inverse
          ? lightTheme.boxShadows.shadowBorderErrorWeak
          : lightTheme.boxShadows.shadowBorderError,
      ),
    );
    const arrow = frame.querySelector("svg")!;
    const icon = arrow.getBoundingClientRect();
    const control = field.getBoundingClientRect();
    const gap = inverse ? icon.left - control.left : control.right - icon.right;
    expect(gap).toBeGreaterThan(0);
    expect(gap).toBeLessThan(icon.width);
    expect(computed(arrow, "pointer-events")).toBe("none");
    await userEvent.keyboard("{Tab}");
    await expect
      .poll(() => computed(frame, "box-shadow"))
      .toBe(
        resolve(
          "box-shadow",
          inverse
            ? lightTheme.boxShadows.shadowFocusInverse
            : lightTheme.boxShadows.shadowFocusShadowBorder,
        ),
      );
  });
  test(variant + " disabled control supports style overrides", () => {
    render(
      <Select
        _disabled={{ color: "colorTextError" }}
        aria-label="Number"
        className="phone"
        disabled
        style={{ width: 180 }}
        variant={variant}
      >
        <Option value="1">555</Option>
      </Select>,
    );
    const field = page.getByRole("combobox").element();
    expect(computed(field, "cursor")).toBe("not-allowed");
    expect(computed(field, "color")).toBe(resolve("color", lightTheme.textColors.colorTextError));
    expect(computed(field, "width")).toBe("180px");
    expect(field.classList.contains("phone")).toBe(true);
  });
}

test("hidden removes the frame, affixes and standalone control from layout", async () => {
  const container = render(
    <div>
      <Select aria-label="Hidden" display={{ base: "block", md: "flex" }} hidden insertBefore="+1">
        <Option value="1">555</Option>
      </Select>
      <SelectElement aria-label="Hidden list" display="block" hidden>
        <Option value="1">555</Option>
      </SelectElement>
    </div>,
  );

  for (const width of [375, 1100]) {
    await page.viewport(width, 600);
    expect(container.getBoundingClientRect().height).toBe(0);

    for (const field of container.querySelectorAll("select")) {
      expect(computed(field, "display")).toBe("none");
    }
  }
});

test("a controlled value stays in sync with the app and reports the requested change", async () => {
  const change = vi.fn();
  render(
    <Select
      aria-label="Method"
      onChange={(event) => change(event.currentTarget.value)}
      value="post"
    >
      <Option value="get">GET</Option>
      <Option value="post">POST</Option>
    </Select>,
  );
  const field = page.getByRole("combobox");
  await userEvent.keyboard("{Tab}{ArrowUp}");
  expect(change).toHaveBeenCalledWith("get");
  await expect.element(field).toHaveValue("post");
});

test("responsive display hides the whole field and keeps both add-ons in line", async () => {
  const group = render(
    <div>
      <Select
        aria-label="Phone"
        display={{ base: "none", md: "block" }}
        hidden={false}
        insertAfter="Optional"
        insertBefore="+1"
      >
        <Option value="1">555</Option>
      </Select>
      <SelectElement aria-label="Standalone" display={{ base: "none", md: "block" }}>
        <Option value="1">555</Option>
      </SelectElement>
    </div>,
  );

  const fields = group.querySelectorAll("select");
  await page.viewport(375, 600);
  expect(group.getBoundingClientRect().height).toBe(0);
  expect(computed(fields.item(1), "display")).toBe("none");
  await page.viewport(1100, 600);
  const control = fields.item(0).getBoundingClientRect();
  expect(control.height).toBeGreaterThan(0);
  expect(computed(fields.item(1), "display")).toBe("block");
  const prefix = page.getByText("+1").element().getBoundingClientRect();
  const suffix = page.getByText("Optional").element().getBoundingClientRect();
  expect(prefix.top).toBe(control.top);
  expect(suffix.top).toBe(control.top);
  expect(prefix.right).toBeLessThanOrEqual(control.left);
  expect(suffix.left).toBeGreaterThanOrEqual(control.right);
});

test("a later display override preserves grid stretching below its breakpoint", async () => {
  const grid = render(
    <div style={{ display: "grid", gridAutoRows: 150 }}>
      <Select aria-label="Default">
        <Option value="1">555</Option>
      </Select>
      <Select aria-label="Object" display={{ md: "none" }} insertAfter="Optional">
        <Option value="1">555</Option>
      </Select>
      <Select aria-label="Array" display={[null, null, "none"]} insertBefore="+1">
        <Option value="1">555</Option>
      </Select>
    </div>,
  );

  const fields = grid.querySelectorAll("select");
  await page.viewport(375, 600);
  expect(Array.from(fields, (field) => field.offsetHeight)).toEqual([150, 150, 150]);
  await page.viewport(1100, 600);
  expect(Array.from(fields, (field) => field.offsetHeight)).toEqual([150, 0, 0]);
  expect(grid.getBoundingClientRect().height).toBe(150);
});
