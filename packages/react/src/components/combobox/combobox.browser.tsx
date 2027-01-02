import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { Button } from "react-aria-components/Button";
import { I18nProvider } from "react-aria-components/I18nProvider";
import { render, computed } from "../../../browser-setup/render.ts";
import {
  Combobox,
  ComboboxInput,
  ComboboxPopover,
  ComboboxListbox,
  ComboboxListboxOption,
} from "./index.ts";

const pills = {
  i18nKeyboardControls: "Supr para quitar.",
  i18nSelectedItemsLabel: "Colores elegidos",
};

const input = page.getByRole("combobox", { name: "Color" });

const options = (
  <ComboboxPopover offset={9}>
    <ComboboxListbox>
      {["Rojo", "Rosa", "Verde", "Azul"].map((color) => (
        <ComboboxListboxOption id={color} key={color}>
          {color}
        </ComboboxListboxOption>
      ))}
      <ComboboxListboxOption hidden id="gris">
        Gris
      </ComboboxListboxOption>
    </ComboboxListbox>
  </ComboboxPopover>
);

test("filters, skips disabled choices and announces the active option before committing", async () => {
  const change = vi.fn();
  const ref = createRef<HTMLInputElement>();
  render(
    <I18nProvider locale="es">
      <Combobox aria-label="Color" disabledKeys={["Rojo"]} onChange={change}>
        <ComboboxInput insertAfter={<Button aria-label="Mostrar colores">+</Button>} ref={ref} />
        {options}
      </Combobox>
    </I18nProvider>,
  );
  await input.click();
  await expect.element(input).toHaveAttribute("aria-expanded", "false");
  await expect.element(page.getByRole("button", { name: /Mostrar colores/ })).toBeVisible();
  await userEvent.keyboard("ro");
  await expect.element(page.getByRole("option", { name: "Rosa" })).toBeVisible();
  await expect.element(page.getByRole("option", { name: "Verde" })).not.toBeInTheDocument();
  await userEvent.keyboard("{ArrowDown}");
  const active = ref.current?.getAttribute("aria-activedescendant");
  expect(document.getElementById(active ?? "")?.textContent).toBe("Rosa");
  ref.current?.dispatchEvent(
    new KeyboardEvent("keydown", { bubbles: true, isComposing: true, key: "Enter", keyCode: 229 }),
  );
  expect(change).not.toHaveBeenCalled();
  await userEvent.keyboard("{Enter}");
  expect(change).toHaveBeenCalledWith("Rosa");
  await expect.element(input).toHaveValue("Rosa");
  await expect.element(input).toHaveAttribute("aria-expanded", "false");
});

test("moves from an empty input to pills and returns after the last dismissal", async () => {
  render(
    <Combobox aria-label="Color" defaultValue={["Rojo", "Azul"]} selectionMode="multiple">
      <ComboboxInput pills={pills} />
      {options}
    </Combobox>,
  );
  const group = page.getByRole("listbox", { name: "Colores elegidos" });
  await expect.element(group).toHaveAccessibleDescription("Supr para quitar.");
  await input.click();
  await userEvent.keyboard("{ArrowLeft}");
  await expect.element(group.getByRole("option", { name: "Azul" })).toHaveFocus();
  await userEvent.keyboard("{Delete}");
  await expect.element(group.getByRole("option", { name: "Rojo" })).toHaveFocus();
  await userEvent.keyboard("{Backspace}");
  await expect.element(input).toHaveFocus();
  await expect.element(group).not.toBeInTheDocument();
});

test("flips the popup at the bottom edge and preserves the configured gap", async () => {
  render(
    <Combobox aria-label="Color" bottom="0" menuTrigger="focus" position="fixed" width="size30">
      <ComboboxInput />
      {options}
    </Combobox>,
  );
  await input.click();
  const list = page.getByRole("listbox");
  await expect.element(list).toBeVisible();
  await vi.waitFor(() =>
    expect(
      input.element().getBoundingClientRect().top - list.element().getBoundingClientRect().bottom,
    ).toBeCloseTo(9, 0),
  );
});

test("hidden wins over a display override", () => {
  const root = render(
    <Combobox aria-label="Color" display="flex" hidden>
      <ComboboxInput />
      {options}
    </Combobox>,
  );

  expect(computed(root, "display")).toBe("none");
});

test("selects multiple values and keeps a pill click out of the parent", async () => {
  const click = vi.fn();
  const change = vi.fn();
  render(
    <div onClick={click}>
      <Combobox aria-label="Color" onChange={change} selectionMode="multiple">
        <ComboboxInput pills={pills} />
        {options}
      </Combobox>
    </div>,
  );
  await input.click();
  await userEvent.keyboard("{ArrowDown}{Enter}");
  expect(change).toHaveBeenCalledWith(["Rojo"]);
  await userEvent.keyboard("{Escape}");
  const group = page.getByRole("listbox", { name: "Colores elegidos" });
  await expect.element(group).toBeVisible();
  click.mockClear();
  await userEvent.click(group.element().querySelector("[data-close]")!);
  expect(change).toHaveBeenLastCalledWith([]);
  expect(click).not.toHaveBeenCalled();
  await expect.element(input).toHaveFocus();
});

test("limits the scrolling list with React Aria geometry and merges option styles", async () => {
  const root = createRef<HTMLDivElement>();
  const popup = createRef<HTMLElement>();
  const list = createRef<HTMLDivElement>();
  const item = createRef<HTMLDivElement>();
  render(
    <Combobox
      aria-label="Color"
      className={({ isOpen }) => (isOpen ? "open" : "closed")}
      ref={root}
    >
      <ComboboxInput />
      <ComboboxPopover maxHeight={92} ref={popup}>
        <ComboboxListbox paddingY="space0" ref={list}>
          <ComboboxListboxOption
            className={({ isFocused }) => (isFocused ? "active" : "rest")}
            id="red"
            paddingX="space0"
            ref={item}
            style={{ letterSpacing: 2 }}
          >
            Rojo
          </ComboboxListboxOption>
          {Array.from({ length: 20 }, (_, index) => (
            <ComboboxListboxOption id={index} key={index}>
              {String(index)}
            </ComboboxListboxOption>
          ))}
        </ComboboxListbox>
      </ComboboxPopover>
    </Combobox>,
  );
  await input.click();
  await userEvent.keyboard("{ArrowDown}");
  await vi.waitFor(() => expect(popup.current?.getBoundingClientRect().height).toBe(92));
  expect(list.current?.getBoundingClientRect().height).toBe(92);
  expect(root.current?.classList.contains("open")).toBe(true);
  expect(item.current?.classList.contains("active")).toBe(true);
  expect(computed(item.current!, "padding-left")).toBe("0px");
  expect(computed(item.current!, "letter-spacing")).toBe("2px");
  await userEvent.keyboard("{End}");
  await vi.waitFor(() => expect(list.current?.scrollTop).toBeGreaterThan(0));
});

test("keeps read-only and disabled selections intact", async () => {
  render(
    <>
      <Combobox aria-label="Color" defaultValue={["Rosa"]} isReadOnly selectionMode="multiple">
        <ComboboxInput pills={pills} />
        {options}
      </Combobox>
      <Combobox aria-label="Tono" isDisabled>
        <ComboboxInput />
        {options}
      </Combobox>
    </>,
  );
  await expect.element(page.getByRole("combobox", { name: "Tono" })).toBeDisabled();
  await input.click();
  await userEvent.keyboard("{ArrowDown}{Enter}{ArrowLeft}{Backspace}");
  await expect.element(input).toHaveAttribute("aria-expanded", "false");
  await expect
    .element(page.getByRole("option", { name: "Rosa" }))
    .toHaveAttribute("aria-disabled", "true");
});
