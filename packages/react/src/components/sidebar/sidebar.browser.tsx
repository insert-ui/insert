import { useState, createRef } from "react";
import { DisclosureGroup } from "react-aria-components/DisclosureGroup";
import { expect, expectTypeOf, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render, computed } from "../../../browser-setup/render.ts";
import {
  Sidebar,
  SidebarBody,
  SidebarFooter,
  SidebarHeader,
  SidebarNavigation,
  SidebarNavigationItem,
  SidebarNavigationDisclosure,
  SidebarNavigationDisclosureHeadingWrapper,
  SidebarNavigationDisclosureHeading,
  SidebarNavigationDisclosurePanel,
  SidebarPushContentWrapper,
  SidebarOverlayContentWrapper,
  SidebarCollapseButton,
  type SidebarProps,
  type SidebarCollapseButtonProps,
} from "./index.ts";

const links = {
  i18nMainContentSkipLinkText: "Ir al contenido",
  i18nNavigationSkipLinkText: "Ir al menú",
  mainContentSkipLinkID: "content",
  sidebarNavigationSkipLinkID: "navigation",
};

const labels = { i18nCollapseLabel: "Cerrar menú", i18nExpandLabel: "Abrir menú" };

function Layout({ compact = false, header = false, overlay = false } = {}) {
  const [collapsed, setCollapsed] = useState(false);
  const variant = compact ? "compact" : "default";
  const Wrapper = overlay ? SidebarOverlayContentWrapper : SidebarPushContentWrapper;

  return (
    <>
      <Sidebar
        {...links}
        {...(header
          ? { i18nTopbarSkipLinkText: "Ir a la cabecera", topbarSkipLinkID: "header" }
          : { i18nTopbarSkipLinkText: undefined, topbarSkipLinkID: undefined })}
        collapsed={collapsed}
        id="sidebar"
        style={{ transition: "none" }}
        variant={variant}
      >
        <SidebarBody>
          <SidebarNavigation aria-label="Principal">
            <SidebarNavigationItem href="#content" icon={<span>A</span>} selected>
              Actividad
            </SidebarNavigationItem>
            <SidebarNavigationDisclosure defaultExpanded>
              <SidebarNavigationDisclosureHeadingWrapper>
                <SidebarNavigationDisclosureHeading>Mensajes</SidebarNavigationDisclosureHeading>
              </SidebarNavigationDisclosureHeadingWrapper>
              <SidebarNavigationDisclosurePanel>
                <SidebarNavigationItem href="#content">Enviar</SidebarNavigationItem>
              </SidebarNavigationDisclosurePanel>
            </SidebarNavigationDisclosure>
          </SidebarNavigation>
        </SidebarBody>
        <SidebarFooter>
          <SidebarCollapseButton {...labels} onPress={() => setCollapsed(!collapsed)} />
        </SidebarFooter>
      </Sidebar>
      <Wrapper
        collapsed={collapsed}
        data-target=""
        style={{ transition: "none" }}
        variant={variant}
      >
        {header && (
          <header id="header" tabIndex={-1}>
            Cabecera
          </header>
        )}
        <main id="content" tabIndex={-1}>
          <button aria-controls="sidebar" onClick={() => setCollapsed(!collapsed)} type="button">
            Alternar
          </button>
        </main>
      </Wrapper>
    </>
  );
}

test("translations and destinations must be supplied together", () => {
  expectTypeOf<Omit<typeof links, "i18nMainContentSkipLinkText">>().not.toExtend<SidebarProps>();
  expectTypeOf<Omit<typeof links, "i18nNavigationSkipLinkText">>().not.toExtend<SidebarProps>();
  expectTypeOf<typeof links & { topbarSkipLinkID: string }>().not.toExtend<SidebarProps>();
  expectTypeOf<Pick<SidebarCollapseButtonProps, keyof typeof labels>>().toEqualTypeOf<
    typeof labels
  >();
});

for (const header of [true, false]) {
  test("Tab reveals translated links for mounted targets, header " + header, async () => {
    render(<Layout header={header} />);
    const first = page.getByRole("link", { name: "Ir al contenido" });
    await userEvent.keyboard("{Tab}");
    await expect.element(first).toHaveFocus();
    expect(first.element().getBoundingClientRect().top).toBeGreaterThanOrEqual(0);

    for (const [name, id] of [
      ["Ir al contenido", "content"],
      ["Ir al menú", "navigation"],
      ...(header ? [["Ir a la cabecera", "header"]] : []),
    ]) {
      const link = page.getByRole("link", { name });
      link.element().focus();
      await userEvent.keyboard("{Enter}");
      expect(document.activeElement?.id).toBe(id);
    }

    expect(page.getByRole("link", { name: "Ir a la cabecera" }).all()).toHaveLength(header ? 1 : 0);
  });
}

for (const overlay of [true, false]) {
  for (const compact of [true, false]) {
    test(
      (overlay ? "overlay" : "push") +
        (compact ? " compact" : " default") +
        " reserves space and returns focus on collapse",
      async () => {
        const content = render(<Layout compact={compact} overlay={overlay} />);
        const rail = page.getByRole("complementary");
        const close = page.getByRole("button", { name: "Cerrar menú" });
        const item = page.getByRole("link", { name: "Actividad" });
        await expect.element(item).toHaveAttribute("aria-current", "page");
        expect(computed(rail.element(), "width")).toBe("240px");
        expect(computed(content, "margin-left")).toBe(
          overlay ? (compact ? "76px" : "0px") : "240px",
        );
        await expect.element(close).toHaveAttribute("aria-controls", "sidebar");
        await close.click();
        expect(computed(content, "margin-left")).toBe(compact ? "76px" : "0px");
        await expect
          .element(page.getByRole("button", { name: "Mensajes" }))
          .not.toBeInTheDocument();

        if (compact) {
          expect(computed(rail.element(), "width")).toBe("76px");
          await expect.element(item).toBeVisible();
          const open = page.getByRole("button", { name: "Abrir menú" });
          await expect.element(open).toHaveFocus();
          await expect.element(open).toHaveAttribute("aria-expanded", "false");
        } else {
          await expect.element(rail).not.toBeInTheDocument();
          await expect.element(page.getByRole("button", { name: "Alternar" })).toHaveFocus();
        }

        await userEvent.keyboard("{Enter}");
        await expect.element(page.getByRole("link", { name: "Enviar" })).toBeVisible();
      },
    );
  }
}

test("React Aria owns the trigger, render state and keyboard interaction", async () => {
  const change = vi.fn();
  const ref = createRef<HTMLButtonElement>();
  render(
    <SidebarNavigationDisclosure
      className={({ isExpanded }) => (isExpanded ? "open" : "closed")}
      onExpandedChange={change}
    >
      <SidebarNavigationDisclosureHeadingWrapper>
        <SidebarNavigationDisclosureHeading ref={ref}>
          {({ isPressed }) => (isPressed ? "Pulsado" : "Opciones")}
        </SidebarNavigationDisclosureHeading>
        <button type="button">Más</button>
      </SidebarNavigationDisclosureHeadingWrapper>
      <SidebarNavigationDisclosurePanel>
        <SidebarNavigationItem href="#content">Ajustes</SidebarNavigationItem>
      </SidebarNavigationDisclosurePanel>
    </SidebarNavigationDisclosure>,
  );
  const trigger = page.getByRole("button", { name: "Opciones" });
  await userEvent.keyboard("{Tab}{Enter}");
  await expect.element(trigger).toHaveAttribute("aria-expanded", "true");
  expect(ref.current?.closest(".open")).toBeTruthy();
  expect(change).toHaveBeenCalledWith(true);
  await userEvent.keyboard("{Tab}");
  await expect.element(page.getByRole("button", { name: "Más" })).toHaveFocus();
  await userEvent.keyboard("{Shift>}{Tab}{/Shift} ");
  await expect.element(trigger).toHaveFocus();
  await expect.element(trigger).toHaveAttribute("aria-expanded", "false");
  expect(change).toHaveBeenLastCalledWith(false);
});

test("hidden wins over display and visible parts accept style overrides", () => {
  render(
    <div>
      <SidebarHeader display="flex" hidden>
        Oculto
      </SidebarHeader>
      <SidebarNavigationItem className="custom" display="grid" href="#content" padding="space0">
        Inicio
      </SidebarNavigationItem>
    </div>,
  );
  expect(computed(page.getByText("Oculto").element(), "display")).toBe("none");
  expect(computed(page.getByText("Inicio").element(), "display")).toBe("grid");
  expect(computed(page.getByText("Inicio").element(), "padding")).toBe("0px");
  expect(page.getByText("Inicio").element().classList.contains("custom")).toBe(true);
});

function Controlled({ disableOnClose = false } = {}) {
  const [expanded, setExpanded] = useState(true);

  return (
    <SidebarNavigationDisclosure
      isDisabled={disableOnClose && !expanded}
      isExpanded={expanded}
      onExpandedChange={setExpanded}
    >
      <SidebarNavigationDisclosureHeadingWrapper>
        <SidebarNavigationDisclosureHeading>Cuenta</SidebarNavigationDisclosureHeading>
      </SidebarNavigationDisclosureHeadingWrapper>
      <SidebarNavigationDisclosurePanel>
        <button onClick={() => setExpanded(false)} type="button">
          Cerrar
        </button>
      </SidebarNavigationDisclosurePanel>
    </SidebarNavigationDisclosure>
  );
}

test("controlled groups can disable the trigger on close", async () => {
  render(<Controlled disableOnClose />);
  await page.getByRole("button", { name: "Cerrar" }).click();
  const trigger = page.getByRole("button", { name: "Cuenta" });
  await expect.element(trigger).toHaveAttribute("aria-expanded", "false");
  await expect.element(trigger).toBeDisabled();
});

test("closing a controlled panel returns focus to its trigger", async () => {
  render(<Controlled />);
  await page.getByRole("button", { name: "Cerrar" }).click();
  await expect.element(page.getByRole("button", { name: "Cuenta" })).toHaveFocus();
});

test("React Aria group selection uses numeric IDs and panel render props", async () => {
  const select = vi.fn();
  render(
    <DisclosureGroup defaultExpandedKeys={[1]} onExpandedChange={select}>
      {[1, 2].map((id) => (
        <SidebarNavigationDisclosure id={id} key={id}>
          <SidebarNavigationDisclosureHeadingWrapper>
            <SidebarNavigationDisclosureHeading>Grupo {id}</SidebarNavigationDisclosureHeading>
          </SidebarNavigationDisclosureHeadingWrapper>
          <SidebarNavigationDisclosurePanel
            className={({ isFocusVisibleWithin }) => (isFocusVisibleWithin ? "focused" : "resting")}
            display="flex"
            paddingLeft="space0"
          >
            <SidebarNavigationItem href="#content">Página {id}</SidebarNavigationItem>
          </SidebarNavigationDisclosurePanel>
        </SidebarNavigationDisclosure>
      ))}
    </DisclosureGroup>,
  );
  const second = page.getByRole("button", { name: "Grupo 2" });
  await second.click();
  expect(select).toHaveBeenCalledExactlyOnceWith(new Set([2]));
  await expect
    .element(page.getByRole("button", { name: "Grupo 1" }))
    .toHaveAttribute("aria-expanded", "false");
  const panel = page.getByRole("link", { name: "Página 2" }).element().closest(".resting");
  expect(panel).toHaveStyle({ paddingLeft: "0px" });
});

for (const overlay of [false, true]) {
  test(
    (overlay ? "overlay" : "push") + " restores focus only when resizing hides the focused control",
    async () => {
      await page.viewport(920, 800);
      render(<Layout compact overlay={overlay} />);
      const external = page.getByRole("button", { name: "Alternar" });
      const open = page.getByRole("button", { name: "Abrir menú" });
      await page.getByRole("button", { name: "Cerrar menú" }).click();
      await expect.element(open).toHaveFocus();
      await page.viewport(800, 800);
      await expect.element(open).toHaveFocus();
      await page.viewport(375, 800);
      await expect.element(external).toHaveFocus();
      await page.viewport(920, 800);
      const content = page.getByRole("main");
      content.element().focus();
      await page.viewport(375, 800);
      await expect.element(content).toHaveFocus();
      await page.viewport(1024, 768);
    },
  );
}

test("aria-current defaults to page only when a selected link has no explicit value", () => {
  render(
    <>
      <SidebarNavigationItem aria-current="location" href="#one">
        Uno
      </SidebarNavigationItem>
      <SidebarNavigationItem aria-current={false} href="#two" selected>
        Dos
      </SidebarNavigationItem>
      <SidebarNavigationItem href="#three" selected>
        Tres
      </SidebarNavigationItem>
      <SidebarNavigationItem href="#four">Cuatro</SidebarNavigationItem>
    </>,
  );
  expect(page.getByText("Uno").element()).toHaveAttribute("aria-current", "location");
  expect(page.getByText("Dos").element()).toHaveAttribute("aria-current", "false");
  expect(page.getByText("Tres").element()).toHaveAttribute("aria-current", "page");
  expect(page.getByText("Cuatro").element()).not.toHaveAttribute("aria-current");
});
