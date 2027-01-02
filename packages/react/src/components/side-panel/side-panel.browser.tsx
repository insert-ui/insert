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

function Assistant({ hidden = false, onPress = () => {}, open = false, width = 800 } = {}) {
  const panel = useSidePanelState({ open });

  return (
    <SidePanelContainer
      {...panel}
      i18nCloseSidePanelTitle="Cerrar panel"
      sidePanelId="assistant"
      style={{ width }}
    >
      <SidePanel hidden={hidden} label="Asistente">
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

test("revealing a hidden narrow container opens the dialog and focuses close", async () => {
  const wrapper = render(
    <div hidden>
      <Assistant open width={360} />
    </div>,
  );

  await new Promise(requestAnimationFrame);
  await new Promise(requestAnimationFrame);
  wrapper.removeAttribute("hidden");
  await vi.waitFor(() => expect(dialog.element().matches(":modal")).toBe(true));
  expect(close.element()).toHaveFocus();
  expect(computed(document.documentElement, "overflow")).toBe("hidden");
});

test("both triggers report a hidden controlled panel as collapsed", () => {
  render(<Assistant hidden open />);
  expect(dialog.query()).toBeNull();

  for (const button of [trigger, badge]) {
    expect(button.element()).toHaveAttribute("aria-expanded", "false");
    expect(button.element()).not.toHaveAttribute("aria-controls");
  }
});

test("the sticky panel gains the space above it as the page scrolls", async () => {
  const scroller = render(
    <div style={{ height: window.innerHeight, overflow: "auto" }}>
      <div style={{ paddingTop: 80 }}>
        <Assistant open />
      </div>
      <div style={{ height: window.innerHeight }} />
    </div>,
  );

  await new Promise(requestAnimationFrame);
  await new Promise(requestAnimationFrame);
  const height = dialog.element().clientHeight;
  scroller.scrollTop = 80;
  await vi.waitFor(() => expect(dialog.element().clientHeight).toBe(height + 80));
});

test("closing returns to the initiating trigger even when pointer activation leaves focus elsewhere", async () => {
  render(<Assistant width={360} />);

  for (const button of [badge, trigger]) {
    const target = button.element();
    target.addEventListener("mousedown", (event) => event.preventDefault(), { once: true });
    await button.click();
    await close.click();
    expect(target).toHaveFocus();
  }
});

test("a controlled close preserves focus moved to the page", async () => {
  render(<Assistant />);
  await badge.click();
  await trigger.click();
  expect(dialog.query()).toBeNull();
  expect(trigger.element()).toHaveFocus();
});

test("the dialog keeps its heading and description when switching from push to modal", async () => {
  const ref = createRef<HTMLDivElement>();

  const container = render(
    <SidePanelContainer
      i18nCloseSidePanelTitle="Cerrar panel"
      isOpen
      setIsOpen={vi.fn()}
      style={{ width: 800 }}
    >
      <SidePanel aria-describedby="hint" aria-labelledby="title" label="Asistente" ref={ref}>
        <SidePanelHeader>
          <h2 id="title">Ayuda con mensajes</h2>
        </SidePanelHeader>
        <SidePanelBody>
          <p id="hint">Escribe una pregunta.</p>
        </SidePanelBody>
      </SidePanel>
      <SidePanelPushContentWrapper>
        <SidePanelButton>Consultar</SidePanelButton>
      </SidePanelPushContentWrapper>
    </SidePanelContainer>,
  );

  const panel = page.getByRole("dialog").element();
  expect(panel.id).not.toBe("");
  expect(trigger.element()).toHaveAttribute("aria-controls", panel.id);
  expect(ref.current).not.toHaveAttribute("aria-labelledby");
  expect(ref.current).not.toHaveAttribute("aria-describedby");

  for (const modal of [false, true]) {
    if (modal) {
      container.setAttribute("style", "width:360px");
    }

    await vi.waitFor(() => expect(panel.matches(":modal")).toBe(modal));
    expect(panel).toHaveAccessibleName("Ayuda con mensajes");
    expect(panel).toHaveAccessibleDescription("Escribe una pregunta.");
    expect(panel).toHaveAttribute("aria-label", "Asistente");
    expect(close.element()).toHaveFocus();
  }
});
