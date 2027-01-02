import { Popover } from "react-aria-components/Popover";
import type { Selection } from "react-aria-components";
import { Button } from "../button/index.ts";
import { createRef, useState } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render } from "../../../browser-setup/render.ts";
import {
  Menu,
  MenuBadge,
  MenuHeader,
  MenuItem,
  MenuSection,
  MenuSeparator,
  MenuTrigger,
  SubmenuTrigger,
} from "./index.ts";

test("typeahead and arrows skip labels, rules and disabled shortcuts and return focus", async () => {
  const action = vi.fn();
  const ref = createRef<HTMLDivElement>();

  const button = render(
    <MenuTrigger>
      <Button>Editar</Button>
      <Popover>
        <Menu aria-label="Editar" ref={ref}>
          <MenuSection>
            <MenuHeader>Texto</MenuHeader>
            <MenuItem>Cortar</MenuItem>
            <MenuItem aria-keyshortcuts="Meta+S" isDisabled>
              Guardar
            </MenuItem>
          </MenuSection>
          <MenuSeparator />
          <MenuItem onAction={action} paddingLeft="space0" variant="destructive">
            Borrar
          </MenuItem>
        </Menu>
      </Popover>
    </MenuTrigger>,
  );

  await userEvent.tab();
  await userEvent.keyboard("{Enter}");
  await expect.element(page.getByRole("menuitem", { name: "Cortar" })).toHaveFocus();
  expect(ref.current).toBe(page.getByRole("menu").element());
  expect(page.getByRole("menuitem", { name: "Guardar" }).element()).toHaveAttribute(
    "aria-keyshortcuts",
    "Meta+S",
  );
  expect(page.getByRole("separator").element()).toBeVisible();
  await userEvent.keyboard("{ArrowDown}");
  const item = page.getByRole("menuitem", { name: "Borrar" });
  await expect.element(item).toHaveFocus();
  expect(computed(item.element(), "padding-left")).toBe("0px");
  await userEvent.keyboard("{ArrowUp}b");
  await expect.element(item).toHaveFocus();
  await userEvent.keyboard("{Enter}");
  expect(action).toHaveBeenCalledOnce();
  await expect.element(page.getByRole("button")).toHaveFocus();
  expect(button).toHaveAttribute("aria-expanded", "false");
});

test("opens and closes a submenu from the keyboard", async () => {
  render(
    <MenuTrigger>
      <Button>Code</Button>
      <Popover>
        <Menu aria-label="Code">
          <SubmenuTrigger>
            <MenuItem>Preferences</MenuItem>
            <Popover>
              <Menu aria-label="Preferences">
                <MenuItem>Settings</MenuItem>
              </Menu>
            </Popover>
          </SubmenuTrigger>
        </Menu>
      </Popover>
    </MenuTrigger>,
  );
  await userEvent.tab();
  await userEvent.keyboard("{ArrowDown}");
  await expect.element(page.getByText("Preferences")).toHaveFocus();
  await userEvent.keyboard("{ArrowRight}");
  await expect.element(page.getByText("Settings")).toHaveFocus();
  await userEvent.keyboard("{ArrowLeft}");
  await expect.element(page.getByText("Preferences")).toHaveFocus();
  await userEvent.keyboard("{Escape}");
  await expect.element(page.getByRole("button")).toHaveFocus();
});

test("keeps independent checkbox and radio choices in mixed groups", async () => {
  render(
    <MenuTrigger>
      <Button>View</Button>
      <Popover>
        <Menu aria-label="View" shouldCloseOnSelect={false}>
          <MenuSection selectionMode="multiple">
            <MenuHeader>Format</MenuHeader>
            <MenuItem id="bold">Bold</MenuItem>
            <MenuItem id="italic">Italic</MenuItem>
          </MenuSection>
          <MenuSection defaultSelectedKeys={["grid"]} selectionMode="single">
            <MenuHeader>Layout</MenuHeader>
            <MenuItem id="list">List</MenuItem>
            <MenuItem id="grid">Grid</MenuItem>
          </MenuSection>
          <MenuItem href="/home">Home</MenuItem>
          <MenuItem href="https://example.org">Docs</MenuItem>
        </Menu>
      </Popover>
    </MenuTrigger>,
  );
  await page.getByRole("button").click();

  for (const name of ["Bold", "Italic", "List"]) {
    await page.getByText(name).click();
  }

  for (const name of ["Bold", "Italic"]) {
    await expect
      .element(page.getByRole("menuitemcheckbox", { name }))
      .toHaveAttribute("aria-checked", "true");
  }

  await expect
    .element(page.getByRole("menuitemradio", { name: "Grid" }))
    .toHaveAttribute("aria-checked", "false");
  await expect
    .element(page.getByRole("menuitemradio", { name: "List" }))
    .toHaveAttribute("aria-checked", "true");
  expect(page.getByText("Home").element()).toHaveAttribute("href", "/home");
  expect(page.getByText("Docs").element()).toHaveAttribute("rel", "noreferrer noopener");
});

function Account() {
  const [open, setOpen] = useState(false);

  return (
    <MenuTrigger isOpen={open} onOpenChange={setOpen}>
      <MenuBadge i18nButtonLabel="Cambiar cuenta">Trabajo</MenuBadge>
      <Popover>
        <Menu aria-label="Cuentas">
          <MenuItem>Casa</MenuItem>
        </Menu>
      </Popover>
    </MenuTrigger>
  );
}

test("names the badge trigger in the app language", async () => {
  render(<Account />);
  expect(page.getByText("Trabajo").element()).toBeVisible();
  const button = page.getByRole("button", { name: "Cambiar cuenta" });
  await button.click();
  await page.getByText("Casa").click();
  await expect.element(button).toHaveFocus();
});

function Display() {
  const [keys, setKeys] = useState<Selection>(new Set());

  return (
    <MenuTrigger>
      <Button>Display</Button>
      <Popover>
        <Menu
          aria-label="Display"
          onSelectionChange={setKeys}
          selectedKeys={keys}
          selectionMode="single"
        >
          <MenuItem id="list">List</MenuItem>
        </Menu>
      </Popover>
    </MenuTrigger>
  );
}

test("keeps the chosen view when the menu reopens", async () => {
  render(<Display />);
  const button = page.getByRole("button");
  await button.click();
  await page.getByText("List").click();
  await expect.element(button).toHaveFocus();
  await button.click();
  expect(page.getByRole("menuitemradio").element()).toHaveAttribute("aria-checked", "true");
});

test("keeps hidden triggers and items out of navigation", async () => {
  render(
    <>
      <MenuBadge hidden i18nButtonLabel="Cambiar">
        Cuenta
      </MenuBadge>
      <MenuTrigger>
        <Button>Visible</Button>
        <Popover>
          <Menu aria-label="Actions">
            <MenuItem hidden>Skip</MenuItem>
            <MenuItem>First</MenuItem>
          </Menu>
        </Popover>
      </MenuTrigger>
    </>,
  );

  expect(page.getByText("Cuenta").element()).not.toBeVisible();
  await userEvent.tab();
  await userEvent.keyboard("{Enter}");
  await expect.element(page.getByText("First")).toHaveFocus();
});

test("applies section styling, item overrides, refs and render props to the interactive elements", async () => {
  const link = createRef<HTMLDivElement>();
  const rule = createRef<HTMLHRElement>();
  render(
    <MenuTrigger>
      <Button>Actions</Button>
      <Popover>
        <Menu aria-label="Actions" paddingTop="space0">
          <MenuSection>
            <MenuHeader color="colorText">Tools</MenuHeader>
            <MenuItem className="custom" href="#tools" ref={link} textValue="Tools link">
              {({ isFocused }) => (isFocused ? "Tools link" : "Tools")}
            </MenuItem>
            <MenuItem isDisabled>Disabled</MenuItem>
          </MenuSection>
          <MenuSeparator ref={rule} />
          <MenuItem _focus={{ color: "colorText" }} variant="destructive">
            Delete
          </MenuItem>
        </Menu>
      </Popover>
    </MenuTrigger>,
  );
  await userEvent.tab();
  await userEvent.keyboard("{Enter}");
  const item = page.getByRole("menuitem", { name: "Tools link" });
  await expect.element(item).toHaveFocus();
  expect(link.current).toBe(item.element());
  expect(item.element()).toHaveClass("custom");
  expect(rule.current).toBe(page.getByRole("separator").element());
  expect(computed(page.getByRole("menu").element(), "padding-top")).toBe("0px");
  expect(computed(item.element(), "display")).toBe("flex");
  const danger = page.getByRole("menuitem", { name: "Delete" });
  expect(computed(item.element(), "padding-inline-start")).not.toBe(
    computed(danger.element(), "padding-inline-start"),
  );
  const resting = computed(danger.element(), "color");
  await userEvent.keyboard("{ArrowDown}");
  await expect.element(danger).toHaveFocus();
  expect(computed(danger.element(), "color")).not.toBe(resting);
  await userEvent.keyboard("{ArrowUp}{Enter}");
  await expect.element(page.getByRole("button")).toHaveFocus();
  expect(window.location.hash).toBe("#tools");
});
