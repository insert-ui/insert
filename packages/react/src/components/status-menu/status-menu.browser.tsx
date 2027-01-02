import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render } from "../../../browser-setup/render.ts";
import { Menu, MenuTrigger, MenuItem } from "../menu/index.ts";
import { Popover } from "../popover/index.ts";
import { StatusMenuBadge, StatusMenuItemChild } from "./index.ts";

test("the translated trigger opens a radio menu and restores focus after selection", async () => {
  const select = vi.fn();
  const button = createRef<HTMLButtonElement>();
  const child = createRef<HTMLDivElement>();

  const badge = render(
    <MenuTrigger>
      <StatusMenuBadge
        className="custom"
        i18nButtonLabel="Cambiar disponibilidad"
        paddingX="space0"
        ref={button}
        style={{ fontWeight: 500 }}
        variant="ConnectivityAvailable"
      >
        Disponible
      </StatusMenuBadge>
      <Popover offset={8}>
        <Menu defaultSelectedKeys={["online"]} onSelectionChange={select} selectionMode="single">
          <MenuItem id="online" textValue="Disponible">
            <StatusMenuItemChild variant="ConnectivityAvailable">Disponible</StatusMenuItemChild>
          </MenuItem>
          <MenuItem id="busy" textValue="Ocupado">
            <StatusMenuItemChild
              columnGap="space0"
              ref={child}
              style={{ fontWeight: 600 }}
              variant="ConnectivityBusy"
            >
              Ocupado
            </StatusMenuItemChild>
          </MenuItem>
        </Menu>
      </Popover>
    </MenuTrigger>,
  );

  const trigger = page.getByRole("button", { name: "Cambiar disponibilidad" });
  expect(button.current).toBe(trigger.element());
  expect(badge).toHaveClass("custom");
  expect(computed(badge, "padding-left")).toBe("0px");
  expect(computed(badge, "font-weight")).toBe("500");
  await userEvent.tab();
  await userEvent.keyboard("{Enter}");
  await expect.element(page.getByRole("menu", { name: "Cambiar disponibilidad" })).toBeVisible();
  await expect
    .element(page.getByRole("menuitemradio", { name: "Disponible" }))
    .toHaveAttribute("aria-checked", "true");
  await userEvent.keyboard("o");
  await expect.element(page.getByRole("menuitemradio", { name: "Ocupado" })).toHaveFocus();
  const label = page.getByText("Ocupado").element();
  expect(child.current).toBe(label);
  expect(computed(label, "column-gap")).toBe("0px");
  expect(computed(label, "font-weight")).toBe("600");
  await userEvent.keyboard("{Enter}");
  expect(select.mock.calls[0]?.[0].has("busy")).toBe(true);
  await expect.element(trigger).toHaveFocus();
  await userEvent.keyboard("{ArrowDown}{Escape}");
  await expect.element(trigger).toHaveFocus();
});

test("hidden parts stay hidden with display overrides and disabled triggers skip focus", async () => {
  render(
    <>
      <StatusMenuBadge display="flex" hidden i18nButtonLabel="Cambiar" variant="ProcessDisabled">
        Pausa
      </StatusMenuBadge>
      <StatusMenuItemChild display="flex" hidden variant="ProcessDraft">
        Borrador
      </StatusMenuItemChild>
      <StatusMenuBadge disabled i18nButtonLabel="Editar" variant="ProcessDraft">
        En revisión
      </StatusMenuBadge>
    </>,
  );
  await expect.element(page.getByText("Pausa")).not.toBeVisible();
  await expect.element(page.getByText("Borrador")).not.toBeVisible();
  await expect.element(page.getByRole("button", { name: "Editar" })).toBeDisabled();
});
