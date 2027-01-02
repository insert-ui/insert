import { I18nProvider } from "react-aria/I18nProvider";
import { Popover } from "../popover/index.ts";
import type { Selection } from "react-aria-components";
import { Button } from "../button/index.ts";
import { createRef, useState } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { darkTheme } from "../../tokens/index.ts";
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
        <Menu aria-label="Actions" className="surface" paddingTop="space0">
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
  expect(page.getByRole("menu").element()).toHaveClass("surface");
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

function Formats() {
  const [visible, setVisible] = useState(true);

  return (
    <>
      <Button onPress={() => setVisible(false)}>Clear</Button>
      <Menu
        aria-label="Formats"
        className={({ isEmpty }) => (isEmpty ? "empty" : "full")}
        paddingTop="space0"
        selectionMode="multiple"
        shouldCloseOnSelect={false}
        style={({ isEmpty }) => ({ opacity: isEmpty ? 0.5 : 0.9 })}
      >
        {visible && (
          <MenuItem
            className={({ isSelected }) => (isSelected ? "on" : "off")}
            id="bold"
            paddingBottom="space0"
            style={({ isSelected }) => ({ opacity: isSelected ? 1 : 0.7 })}
          >
            Bold
          </MenuItem>
        )}
      </Menu>
    </>
  );
}

test("updates class and style callbacks when selection and menu contents change", async () => {
  render(<Formats />);
  const menu = page.getByRole("menu").element();
  const bold = page.getByRole("menuitemcheckbox", { name: "Bold" });
  expect(menu).toHaveClass("full");
  expect(computed(menu, "opacity")).toBe("0.9");
  expect(computed(menu, "box-sizing")).toBe("border-box");
  expect(computed(bold.element(), "box-sizing")).toBe("border-box");
  expect(computed(menu, "box-shadow")).not.toBe("none");
  expect(computed(menu, "padding-top")).toBe("0px");
  expect(bold.element()).toHaveClass("off");
  expect(computed(bold.element(), "opacity")).toBe("0.7");
  await bold.click();
  await expect.element(bold).toHaveClass("on");
  expect(bold.element()).not.toHaveClass("off");
  expect(computed(bold.element(), "opacity")).toBe("1");
  expect(computed(bold.element(), "display")).toBe("flex");
  expect(computed(bold.element(), "padding-bottom")).toBe("0px");
  await page.getByRole("button", { name: "Clear" }).click();
  await expect.element(page.getByRole("menu")).toHaveClass("empty");
  expect(computed(menu, "opacity")).toBe("0.5");
});

test("styles the whole badge and keeps trigger events and the ref on its button", async () => {
  const ref = createRef<HTMLButtonElement>();
  const onPressStart = vi.fn();

  const badge = render(
    <MenuTrigger>
      <MenuBadge
        className="account"
        i18nButtonLabel="Changer de compte"
        onPressStart={onPressStart}
        paddingInlineStart="space0"
        ref={ref}
        style={{ opacity: 0.8 }}
      >
        Travail
      </MenuBadge>
      <Popover>
        <Menu aria-label="Comptes">
          <MenuItem>Maison</MenuItem>
        </Menu>
      </Popover>
    </MenuTrigger>,
  );

  const button = page.getByRole("button", { name: "Changer de compte" });
  expect(badge).toHaveClass("account");
  expect(computed(badge, "padding-inline-start")).toBe("0px");
  expect(computed(badge, "opacity")).toBe("0.8");
  expect(ref.current).toBe(button.element());
  expect(button.element()).not.toHaveClass("account");
  expect(computed(button.element(), "opacity")).toBe("1");
  await button.click();
  expect(onPressStart).toHaveBeenCalledOnce();
  await expect.element(page.getByRole("menuitem", { name: "Maison" })).toBeVisible();
});

test("group indentation yields to base and responsive padding", async () => {
  await page.viewport(375, 600);
  render(
    <Menu aria-label="View">
      <MenuSection>
        <MenuHeader>Layout</MenuHeader>
        <MenuItem>Default</MenuItem>
        <MenuItem paddingInlineStart="space0">Flush</MenuItem>
        <MenuItem paddingInlineStart={{ md: "space0" }}>Responsive</MenuItem>
      </MenuSection>
    </Menu>,
  );

  const menu = page.getByRole("menu");

  const padding = (name: string) =>
    computed(menu.getByRole("menuitem", { name }).element(), "padding-inline-start");

  expect(padding("Flush")).toBe("0px");
  expect(padding("Responsive")).toBe(padding("Default"));
  expect(padding("Default")).not.toBe("0px");
  await page.viewport(1100, 600);
  expect(padding("Responsive")).toBe("0px");
});

test("the submenu chevron follows the opening key in a right-to-left locale", async () => {
  render(
    <I18nProvider locale="ar">
      <MenuTrigger>
        <Button>ملف</Button>
        <Popover>
          <Menu aria-label="ملف">
            <SubmenuTrigger>
              <MenuItem>خيارات</MenuItem>
              <Popover>
                <Menu aria-label="خيارات">
                  <MenuItem>حفظ</MenuItem>
                </Menu>
              </Popover>
            </SubmenuTrigger>
          </Menu>
        </Popover>
      </MenuTrigger>
    </I18nProvider>,
  );
  await userEvent.tab();
  await userEvent.keyboard("{ArrowDown}");
  const trigger = page.getByRole("menuitem", { name: "خيارات" });
  await expect.element(trigger).toHaveFocus();
  expect(trigger.element().querySelector("svg")).toHaveClass("tabler-icon-chevron-left");
  await userEvent.keyboard("{ArrowLeft}");
  await expect.element(page.getByRole("menuitem", { name: "حفظ" })).toHaveFocus();
});

test("partial responsive styles preserve the menu surface below the breakpoint", async () => {
  await page.viewport(375, 600);
  render(
    <div data-panda-theme="dark">
      <Menu
        aria-label="Actions"
        backgroundColor={{ md: "colorBackgroundBody" }}
        className={({ isEmpty }) => (isEmpty ? "empty" : "full")}
        paddingY={{ md: "space0" }}
      >
        <MenuItem>Copy</MenuItem>
      </Menu>
    </div>,
  );
  const menu = page.getByRole("menu").element();
  expect(menu).toHaveClass("full");
  expect(computed(menu, "padding-block-start")).toBe(
    resolve("padding-top", darkTheme.spacings.space30),
  );
  expect(computed(menu, "background-color")).toBe(
    resolve("background-color", darkTheme.backgroundColors.colorBackgroundWeaker),
  );
  await page.viewport(1100, 600);
  expect(computed(menu, "padding-block-start")).toBe("0px");
  expect(computed(menu, "background-color")).toBe(
    resolve("background-color", darkTheme.backgroundColors.colorBackgroundBody),
  );
});

test("partial overrides keep item, header and separator defaults below md", async () => {
  await page.viewport(375, 600);
  render(
    <div data-panda-theme="dark">
      <Menu aria-label="Actions">
        <MenuSection>
          <MenuHeader display={{ md: "block" }} paddingY={{ md: "space0" }}>
            Tools
          </MenuHeader>
          <MenuItem
            _focus={{ backgroundColor: { md: "colorBackgroundBody" } }}
            color={{ md: "colorText" }}
            display={{ md: "block" }}
            paddingY={{ md: "space0" }}
            variant="destructive"
          >
            Delete
          </MenuItem>
          <MenuItem _disabled={{ color: { md: "colorText" } }} isDisabled>
            Save
          </MenuItem>
        </MenuSection>
        <MenuSeparator marginY={{ md: "space0" }} />
      </Menu>
    </div>,
  );
  const header = page.getByText("Tools").element();
  const item = page.getByRole("menuitem", { name: "Delete" }).element();
  const disabled = page.getByRole("menuitem", { name: "Save" }).element();
  const rule = page.getByRole("separator").element();
  await userEvent.tab();
  await expect.element(item).toHaveFocus();

  for (const element of [header, item]) {
    expect(computed(element, "display")).toBe("flex");
    expect(computed(element, "padding-block-start")).toBe(
      resolve("padding-top", darkTheme.spacings.space30),
    );
  }

  expect(computed(rule, "margin-top")).toBe(resolve("margin-top", darkTheme.spacings.space40));
  expect(computed(item, "color")).toBe(resolve("color", darkTheme.textColors.colorTextDestructive));
  expect(computed(item, "background-color")).toBe(
    resolve("background-color", darkTheme.backgroundColors.colorBackgroundDestructiveWeakest),
  );
  expect(computed(disabled, "color")).toBe(resolve("color", darkTheme.textColors.colorTextWeaker));
  await page.viewport(1100, 600);

  for (const element of [header, item]) {
    expect(computed(element, "display")).toBe("block");
    expect(computed(element, "padding-block-start")).toBe("0px");
  }

  expect(computed(rule, "margin-top")).toBe("0px");
  expect(computed(item, "color")).toBe(resolve("color", darkTheme.textColors.colorText));
  expect(computed(item, "background-color")).toBe(
    resolve("background-color", darkTheme.backgroundColors.colorBackgroundBody),
  );
  expect(computed(disabled, "color")).toBe(resolve("color", darkTheme.textColors.colorText));
});

test("a positioned menu keeps keyboard focus when more actions arrive", async () => {
  const result = Promise.withResolvers<string>();

  function Actions() {
    const [extra, setExtra] = useState("");

    return (
      <MenuTrigger
        onOpenChange={(open) => {
          if (open) {
            void result.promise.then(setExtra);
          }
        }}
      >
        <Button>Actions</Button>
        <Popover offset={32} placement="bottom start">
          <Menu aria-label="Actions">
            <MenuItem>Copy</MenuItem>
            {extra ? <MenuItem>{extra}</MenuItem> : null}
          </Menu>
        </Popover>
      </MenuTrigger>
    );
  }

  const button = render(<Actions />);
  await userEvent.tab();
  await userEvent.keyboard("{ArrowDown}");
  const copy = page.getByRole("menuitem", { name: "Copy" });
  await expect.element(copy).toHaveFocus();
  const menu = page.getByRole("menu").element();
  expect(menu.getBoundingClientRect().top - button.getBoundingClientRect().bottom).toBeCloseTo(
    32,
    0,
  );
  result.resolve("Paste");
  await expect.element(page.getByRole("menuitem", { name: "Paste" })).toBeVisible();
  await expect.element(copy).toHaveFocus();
  await userEvent.keyboard("{ArrowDown}");
  await expect.element(page.getByRole("menuitem", { name: "Paste" })).toHaveFocus();
  await userEvent.keyboard("{Escape}");
  await expect.poll(() => document.activeElement).toBe(button);
});
