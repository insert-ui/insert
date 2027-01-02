import { createRef } from "react";
import { Popover } from "react-aria-components/Popover";
import { expect, expectTypeOf, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render } from "../../../browser-setup/render.ts";
import { Button } from "../button/index.ts";
import { MenuTrigger, Menu, MenuItem } from "../menu/index.ts";
import {
  type SidePanelContainerProps,
  type SidePanelProps,
  SidePanelContainer,
  SidePanelButton,
  SidePanelBadgeButton,
  SidePanelPushContentWrapper,
  SidePanel,
  SidePanelHeader,
  SidePanelHeaderActions,
  SidePanelBody,
  SidePanelFooter,
  useSidePanelState,
} from "./index.ts";

const dialog = page.getByRole("dialog", { name: "Asistente" });

const close = page.getByRole("button", { name: "Cerrar panel" });

const trigger = page.getByRole("button", { name: "Consultar" });

const badge = page.getByRole("button", { name: "Ayuda" });

const input = page.getByRole("textbox", { name: "Pregunta" });

function Assistant({ onPress = () => {}, width = 800 } = {}) {
  const panel = useSidePanelState();

  return (
    <SidePanelContainer
      {...panel}
      i18nCloseSidePanelTitle="Cerrar panel"
      sidePanelId="assistant"
      style={{ width }}
    >
      <SidePanel label="Asistente">
        <SidePanelHeader>
          Asistente
          <SidePanelHeaderActions>
            <MenuTrigger>
              <Button>Opciones</Button>
              <Popover>
                <Menu aria-label="Opciones">
                  <MenuItem>Nuevo</MenuItem>
                </Menu>
              </Popover>
            </MenuTrigger>
          </SidePanelHeaderActions>
        </SidePanelHeader>
        <SidePanelBody>
          <input aria-label="Pregunta" />
        </SidePanelBody>
        <SidePanelFooter variant="chat">
          <Button>Enviar</Button>
        </SidePanelFooter>
      </SidePanel>
      <SidePanelPushContentWrapper>
        <SidePanelButton onPress={onPress}>Consultar</SidePanelButton>
        <SidePanelBadgeButton onClick={onPress} variant="neutral">
          Ayuda
        </SidePanelBadgeButton>
      </SidePanelPushContentWrapper>
    </SidePanelContainer>
  );
}

test("both triggers retain their names and return focus after a nonblocking interaction", async () => {
  const press = vi.fn();
  const container = render(<Assistant onPress={press} />);
  await userEvent.tab();
  await expect.element(trigger).toHaveFocus();
  await userEvent.keyboard("{Enter}");
  await expect.element(close).toHaveFocus();
  expect(dialog.element()).toHaveAccessibleName("Asistente");
  expect(trigger.element()).toHaveAttribute("aria-controls", "assistant");
  expect(close.element()).toHaveAttribute("aria-expanded", "true");
  expect(badge.element()).toHaveAttribute("aria-expanded", "true");
  expect(container.lastElementChild?.clientWidth).toBe(400);
  await userEvent.tab();
  await expect.element(input).toHaveFocus();
  await userEvent.tab();
  await userEvent.tab();
  await expect.element(trigger).toHaveFocus();
  await close.click();
  await expect.element(trigger).toHaveFocus();
  expect(container.lastElementChild?.clientWidth).toBe(800);
  await badge.click();
  await expect.element(close).toHaveFocus();
  await close.click();
  await expect.element(badge).toHaveFocus();
  expect(press).toHaveBeenCalledTimes(2);
  expect(trigger.element()).toHaveAttribute("aria-expanded", "false");
});

test("crossing the container threshold keeps the draft and focus, locks only the narrow page and restores the opener", async () => {
  const container = render(<Assistant width={640} />);
  await trigger.click();
  await input.fill("Hola");
  const field = input.element();
  const panel = dialog.element();
  expect(panel.matches(":modal")).toBe(false);
  container.setAttribute("style", "width:639px");
  await vi.waitFor(() => expect(panel.matches(":modal")).toBe(true));
  expect(field).toHaveFocus();
  expect(computed(document.documentElement, "overflow")).toBe("hidden");
  expect(panel.clientWidth).toBe(document.documentElement.clientWidth);
  container.setAttribute("style", "width:640px");
  await vi.waitFor(() => expect(panel.matches(":modal")).toBe(false));
  expect(input.element()).toBe(field);
  expect(field).toHaveValue("Hola");
  expect(field).toHaveFocus();
  expect(computed(document.documentElement, "overflow")).not.toBe("hidden");
  await close.click();
  await expect.element(trigger).toHaveFocus();
});

test("Escape closes a nested menu before the full-width panel", async () => {
  render(<Assistant width={360} />);
  await badge.click();
  await expect.element(close).toHaveFocus();
  await page.getByRole("button", { name: "Opciones" }).click();
  await expect.element(page.getByRole("menuitem")).toBeVisible();
  await userEvent.keyboard("{Escape}");
  await expect.element(page.getByRole("button", { name: "Opciones" })).toHaveFocus();
  await userEvent.keyboard("{Escape}");
  await expect.element(badge).toHaveFocus();
  expect(dialog.query()).toBeNull();
});

test("the panel ref reaches the surface and hidden parts stay out of layout", () => {
  const ref = createRef<HTMLDivElement>();
  render(
    <SidePanelContainer i18nCloseSidePanelTitle="Cerrar panel" isOpen setIsOpen={vi.fn()}>
      <SidePanel className="panel" label="Asistente" paddingBottom="space0" ref={ref}>
        <SidePanelHeader display="flex" hidden />
        <SidePanelBody display="flex" hidden />
        <SidePanelFooter justifyContent="flex-end">Guardar</SidePanelFooter>
      </SidePanel>
      <SidePanelPushContentWrapper>
        <SidePanelButton hidden>Consultar</SidePanelButton>
        <SidePanelBadgeButton hidden variant="neutral">
          Ayuda
        </SidePanelBadgeButton>
      </SidePanelPushContentWrapper>
    </SidePanelContainer>,
  );
  expect(ref.current).toHaveClass("panel");
  expect(ref.current).toHaveStyle({ paddingBottom: "0px" });
  expect(page.getByText("Guardar").element()).toHaveStyle({ justifyContent: "flex-end" });

  for (const part of document.querySelectorAll("[hidden]")) {
    expect(computed(part, "display")).toBe("none");
  }
});

test("apps must name the panel and translate its close action", () => {
  expectTypeOf<Pick<SidePanelContainerProps, "i18nCloseSidePanelTitle">>().toEqualTypeOf<{
    i18nCloseSidePanelTitle: string;
  }>();
  expectTypeOf<Pick<SidePanelProps, "label">>().toEqualTypeOf<{ label: string }>();
});

test("a smaller visual viewport keeps the chat footer above the software keyboard", async () => {
  const viewport = window.visualViewport;

  if (!viewport) {
    throw new Error("This test needs the Visual Viewport API.");
  }

  render(<Assistant width={360} />);
  await trigger.click();
  await input.fill("Hola");
  const panel = dialog.element();
  const height = vi.spyOn(viewport, "height", "get").mockReturnValue(320);
  const top = vi.spyOn(viewport, "offsetTop", "get").mockReturnValue(40);

  try {
    viewport.dispatchEvent(new Event("resize"));
    await vi.waitFor(() => expect(panel.getBoundingClientRect().height).toBe(320));
    expect(panel.getBoundingClientRect().top).toBe(40);
    expect(
      page.getByRole("button", { name: "Enviar" }).element().getBoundingClientRect().bottom,
    ).toBeLessThanOrEqual(360);
    expect(input.element()).toHaveFocus();
  } finally {
    height.mockRestore();
    top.mockRestore();
    viewport.dispatchEvent(new Event("resize"));
  }

  await vi.waitFor(() => expect(panel.clientHeight).toBe(window.innerHeight));
});

test("a trigger near the bottom of the page leaves room for the panel body", async () => {
  render(
    <div style={{ paddingTop: window.innerHeight - 100 }}>
      <Assistant />
    </div>,
  );
  await trigger.click();
  await expect.element(close).toHaveFocus();
  expect(dialog.element().clientHeight).toBeGreaterThanOrEqual(
    Math.min(window.innerHeight, 400) - 24,
  );
  expect(input.element().parentElement?.clientHeight).toBeGreaterThan(0);
});
