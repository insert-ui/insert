import { createRef, useState } from "react";
import { test, expect, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import {
  VisualPickerCheckbox,
  VisualPickerCheckboxGroup,
  VisualPickerRadioGroup,
  VisualPickerRadio,
} from "./index.ts";

test("arrow keys select enabled radios and submit the group name", async () => {
  const ref = createRef<HTMLInputElement>();
  const change = vi.fn();

  function Plans() {
    const [value, setValue] = useState("basic");

    return (
      <form onReset={() => setValue("basic")}>
        <VisualPickerRadioGroup
          legend="Plan"
          name="plan"
          onChange={setValue}
          orientation="horizontal"
          value={value}
        >
          <VisualPickerRadio labelText="Básico" value="basic">
            30 dólares
          </VisualPickerRadio>
          <VisualPickerRadio disabled labelText="Empresa" value="business">
            150 dólares
          </VisualPickerRadio>
          <VisualPickerRadio
            _checked={{ paddingTop: "space20" }}
            labelText="Pro"
            name="ignored"
            onFocus={change}
            ref={ref}
            value="pro"
          >
            300 dólares
          </VisualPickerRadio>
        </VisualPickerRadioGroup>
        <button type="reset">Reset</button>
      </form>
    );
  }

  const form = render(<Plans />);
  const first = page.getByRole("radio", { name: "Básico" });
  await userEvent.tab();
  await expect.element(first).toHaveFocus();
  await userEvent.keyboard("[ArrowRight]");
  const pro = page.getByRole("radio", { name: "Pro" });
  await expect.element(pro).toHaveFocus();
  await expect.element(pro).toBeChecked();
  expect(change).toHaveBeenCalledOnce();
  expect(ref.current?.value).toBe("pro");
  const card = ref.current!.parentElement!;
  expect(computed(card, "outline-style")).toBe("solid");
  expect(computed(card, "align-items")).toBe(resolve("align-items", "flex-start"));
  expect(computed(card, "padding-top")).toBe("4px");
  expect(new FormData(document.forms[0]!).get("plan")).toBe("pro");
  await userEvent.click(form.querySelector("button")!);
  await expect.element(first).toBeChecked();
  expect(new FormData(document.forms[0]!).get("plan")).toBe("basic");
});

test("translated legend, descriptions, mixed state and checkbox values follow keyboard and reset", async () => {
  const group = createRef<HTMLFieldSetElement>();
  const ref = createRef<HTMLInputElement>();

  function Days() {
    const [checked, setChecked] = useState(false);

    return (
      <form onReset={() => setChecked(false)}>
        <span id="hint">Por la mañana.</span>
        <VisualPickerCheckboxGroup
          helpText="Elige un día."
          i18nRequiredLabel="(obligatorio)"
          legend="Días"
          name="days"
          ref={group}
          required
        >
          <VisualPickerCheckbox
            _mixed={{ paddingBottom: "space20" }}
            aria-describedby="hint"
            checked={checked}
            indeterminate={!checked}
            labelText="Lunes"
            onChange={(e) => setChecked(e.currentTarget.checked)}
            ref={ref}
            value="mon"
          >
            Tres citas.
          </VisualPickerCheckbox>
          <VisualPickerCheckbox checked labelText="Martes" onChange={String} value="tue">
            Martes
          </VisualPickerCheckbox>
        </VisualPickerCheckboxGroup>
        <button type="reset">Restablecer</button>
      </form>
    );
  }

  const form = render(<Days />);
  await expect
    .element(page.getByRole("group", { name: "(obligatorio) Días" }))
    .toHaveAccessibleDescription("Elige un día.");
  expect(group.current?.querySelector("[title]")).toHaveAttribute("title", "(obligatorio)");
  const mon = page.getByRole("checkbox", { name: "Lunes" });
  expect(form.querySelector("[data-insert-input-state]")?.textContent).toBe("Tres citas.");
  await expect.element(mon).toHaveAccessibleDescription("Por la mañana. Tres citas.");
  expect(ref.current?.indeterminate).toBe(true);
  const card = ref.current!.parentElement!;
  expect(computed(card, "padding-bottom")).toBe("4px");
  expect(computed(card, "align-items")).toBe("center");
  await userEvent.tab();
  await expect.element(mon).toHaveFocus();
  await userEvent.keyboard("[Space]");
  await expect.element(mon).toBeChecked();
  expect(ref.current?.indeterminate).toBe(false);
  await userEvent.tab();
  await expect.element(page.getByRole("checkbox", { name: "Martes" })).toHaveFocus();
  expect(new FormData(document.forms[0]!).getAll("days")).toEqual(["mon", "tue"]);
  await userEvent.click(form.querySelector("button")!);
  await expect.element(mon).not.toBeChecked();
  expect(ref.current?.indeterminate).toBe(true);
  expect(new FormData(document.forms[0]!).getAll("days")).toEqual(["tue"]);
});

test("a disabled group wins over disabled false, and hidden cards stay hidden", async () => {
  const change = vi.fn();

  const form = render(
    <form>
      <VisualPickerCheckboxGroup disabled legend="Services" name="services">
        <VisualPickerCheckbox
          _disabled={{ paddingTop: "space20" }}
          checked
          disabled={false}
          labelText="SMS"
          onChange={change}
        >
          SMS
        </VisualPickerCheckbox>
        <VisualPickerCheckbox checked display="flex" hidden labelText="Voice" onChange={change}>
          Voice
        </VisualPickerCheckbox>
      </VisualPickerCheckboxGroup>
    </form>,
  );

  const [sms, voice] = form.querySelectorAll("[data-insert-input-state]");
  expect(computed(sms!, "padding-top")).toBe("4px");
  expect(computed(voice!, "display")).toBe("none");
  await userEvent.click(sms!);
  expect(change).not.toHaveBeenCalled();
  expect(new FormData(document.forms[0]!).has("services")).toBe(false);
});

test("a full-card click uses the choice handler and explicit error state", async () => {
  const change = vi.fn();
  const own = vi.fn();

  const root = render(
    <VisualPickerRadioGroup
      errorText="Choose a plan."
      legend="Plan"
      name="plan"
      onChange={change}
      value=""
    >
      <VisualPickerRadio
        _hover={{ paddingTop: "space20" }}
        className="basic"
        hasError={false}
        labelText="Basic"
        onChange={own}
        value="basic"
      >
        Basic
      </VisualPickerRadio>
      <VisualPickerRadio _invalid={{ paddingBottom: "space20" }} labelText="Pro" value="pro">
        Pro
      </VisualPickerRadio>
    </VisualPickerRadioGroup>,
  );

  const basic = root.querySelector(".basic")!;
  const pro = root.querySelectorAll("input")[1]!;
  expect(basic.querySelector("input")).toHaveAttribute("aria-invalid", "false");
  expect(pro).toHaveAttribute("aria-invalid", "true");
  expect(computed(pro.parentElement!, "padding-bottom")).toBe("4px");
  await userEvent.hover(basic);
  expect(computed(basic, "padding-top")).toBe("4px");
  await userEvent.click(basic);
  expect(own).toHaveBeenCalledOnce();
  expect(change).not.toHaveBeenCalled();
});
