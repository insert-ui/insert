import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { lightTheme } from "../../tokens/index.ts";
import { Button } from "../button/index.ts";
import {
  SideModal,
  SideModalBody,
  SideModalButton,
  SideModalContainer,
  SideModalFooter,
  SideModalFooterActions,
  SideModalHeader,
  SideModalHeading,
  useSideModalState,
} from "./index.ts";

const dialog = page.getByRole("dialog", { name: "Live chat" });

const close = page.getByRole("button", { name: "Fermer" });

test("the trigger names its dialog, confines focus and restores it on Escape", async () => {
  const ref = createRef<HTMLElement>();
  const press = vi.fn();

  const trigger = render(
    <SideModalContainer>
      <SideModalButton onPress={press}>Chat</SideModalButton>
      <SideModal aria-label="Live chat" ref={ref}>
        <SideModalHeader i18nDismissLabel="Fermer">
          <SideModalHeading>Live chat</SideModalHeading>
        </SideModalHeader>
        <SideModalBody>
          <Button>Reply</Button>
        </SideModalBody>
      </SideModal>
    </SideModalContainer>,
  );

  expect(trigger).toHaveAttribute("aria-haspopup", "dialog");
  expect(trigger).toHaveAttribute("aria-expanded", "false");
  await userEvent.tab();
  await userEvent.keyboard("{Enter}");
  await expect.element(dialog).toHaveFocus();
  expect(press).toHaveBeenCalledOnce();
  expect(dialog.element()).toHaveAccessibleName("Live chat");
  expect(close.element()).toHaveAccessibleName("Fermer");
  expect(ref.current).toBe(dialog.element());
  expect(trigger).toHaveAttribute("aria-expanded", "true");
  expect(trigger).toHaveAttribute("aria-controls", dialog.element().id);
  expect(trigger.closest("[inert]")).not.toBeNull();
  expect(computed(document.documentElement, "overflow")).toBe("hidden");
  await userEvent.tab();
  await expect.element(close).toHaveFocus();
  await userEvent.tab({ shift: true });
  await expect.element(page.getByRole("button", { name: "Reply" })).toHaveFocus();
  await userEvent.tab();
  await expect.element(close).toHaveFocus();
  await userEvent.keyboard("{Escape}");
  await expect.element(dialog).not.toBeInTheDocument();
  await expect.element(page.getByRole("button", { name: "Chat" })).toHaveFocus();
  expect(trigger.closest("[inert]")).toBeNull();
});

function Chat() {
  const state = useSideModalState();

  return (
    <>
      <Button onPress={state.open}>Start</Button>
      <SideModalContainer defaultOpen state={state}>
        <SideModalButton>Chat</SideModalButton>
        <SideModal aria-label="Live chat" hideOnEsc={false}>
          <SideModalHeader i18nDismissLabel="Fermer" />
          <SideModalBody>
            <Button onPress={state.close}>End</Button>
          </SideModalBody>
        </SideModal>
      </SideModalContainer>
    </>
  );
}

test("hook state takes precedence and restores focus to the actual opener", async () => {
  const opener = render(<Chat />);
  expect(dialog.query()).toBeNull();
  await page.getByText("Start").click();
  await expect.element(dialog).toHaveFocus();
  expect(opener.closest("[inert]")).not.toBeNull();
  await userEvent.keyboard("{Escape}");
  await expect.element(dialog).toBeVisible();
  await page.getByText("End").click();
  await expect.element(page.getByRole("button", { name: "Start" })).toHaveFocus();
  await page.getByRole("button", { name: "Chat" }).click();
  await close.click();
  await expect.element(page.getByRole("button", { name: "Chat" })).toHaveFocus();
});

test("Escape dismisses only the top layer", async () => {
  render(
    <SideModalContainer defaultOpen>
      <SideModalButton>Chat</SideModalButton>
      <SideModal aria-label="Live chat">
        <SideModalHeader i18nDismissLabel="Fermer" />
        <SideModalBody>
          <SideModalContainer>
            <SideModalButton>Details</SideModalButton>
            <SideModal aria-label="Details">
              <SideModalHeader i18nDismissLabel="Back" />
            </SideModal>
          </SideModalContainer>
        </SideModalBody>
      </SideModal>
    </SideModalContainer>,
  );
  const details = page.getByRole("button", { name: "Details" });
  await details.click();
  await expect.element(page.getByRole("dialog", { name: "Details" })).toHaveFocus();
  await userEvent.keyboard("{Escape}");
  await expect.element(details).toHaveFocus();
  await expect.element(dialog).toBeVisible();
  await userEvent.keyboard("{Escape}");
  await expect.element(dialog).not.toBeInTheDocument();
});

test("the body scrolls between the header and wrapping footer on the right in RTL", async () => {
  await page.viewport(1100, 700);
  render(
    <SideModalContainer defaultOpen>
      <SideModalButton>Chat</SideModalButton>
      <SideModal aria-label="Live chat" dir="rtl">
        <SideModalHeader i18nDismissLabel="Fermer">
          <SideModalHeading>Chat</SideModalHeading>
        </SideModalHeader>
        <SideModalBody>
          <div style={{ height: "200vh" }}>History</div>
        </SideModalBody>
        <SideModalFooter>
          <SideModalFooterActions>
            <Button>Send</Button>
          </SideModalFooterActions>
        </SideModalFooter>
      </SideModal>
    </SideModalContainer>,
  );
  await expect.element(dialog).toHaveFocus();
  const panel = dialog.element();
  await Promise.all(panel.getAnimations().map((animation) => animation.finished));
  expect(panel.getBoundingClientRect().right).toBe(window.innerWidth);
  expect(computed(panel, "background-color")).toBe(
    resolve("background-color", lightTheme.backgroundColors.colorBackgroundWeaker),
  );
  expect(computed(panel, "width")).toBe(resolve("width", lightTheme.sizings.size80));
  expect(page.getByRole("heading", { level: 2 }).element().tagName).toBe("H2");
  const body = panel.children[1];
  const actions = panel.lastElementChild?.firstElementChild;

  if (!body || !actions) {
    throw new Error("Missing body or actions");
  }

  expect(computed(body, "padding-top")).toBe(resolve("padding-top", lightTheme.spacings.space90));
  expect(computed(actions, "justify-content")).toBe(resolve("justify-content", "flex-start"));
  expect(computed(actions, "flex-wrap")).toBe("wrap");
  const top = actions.getBoundingClientRect().top;
  body.scrollTop = 200;
  expect(body.scrollTop).toBe(200);
  expect(actions.getBoundingClientRect().top).toBe(top);
});

test("part overrides reach their elements and hidden parts stay hidden", async () => {
  await page.viewport(1100, 700);
  render(
    <SideModalContainer defaultOpen>
      <SideModalButton>Chat</SideModalButton>
      <SideModal aria-label="Live chat" className="chat" width="size60">
        <SideModalHeader i18nDismissLabel="Fermer" paddingTop="space0">
          <SideModalHeading as="h3" color="colorTextWeak">
            Chat
          </SideModalHeading>
        </SideModalHeader>
        <SideModalBody padding="space0">Messages</SideModalBody>
        <SideModalFooter paddingBottom="space0">
          <SideModalFooterActions justifyContent="space-between">Actions</SideModalFooterActions>
        </SideModalFooter>
        <SideModalHeading hidden>Hidden</SideModalHeading>
        <SideModalHeader hidden i18nDismissLabel="Hidden" />
        <SideModalFooter hidden>Hidden</SideModalFooter>
        <SideModalFooterActions hidden>Hidden</SideModalFooterActions>
      </SideModal>
    </SideModalContainer>,
  );
  await expect.element(dialog).toHaveFocus();
  const panel = dialog.element();
  expect(panel).toHaveClass("chat");
  expect(computed(panel, "width")).toBe(resolve("width", lightTheme.sizings.size60));
  const heading = page.getByRole("heading", { level: 3 }).element();
  expect(computed(heading, "color")).toBe(resolve("color", lightTheme.textColors.colorTextWeak));

  for (const [part, property] of [
    ["HEADER", "padding-top"],
    ["BODY", "padding-left"],
    ["FOOTER", "padding-bottom"],
  ] as const) {
    const target = panel.querySelector('[data-paste-element="SIDE_MODAL_' + part + '"]');

    if (!target) {
      throw new Error(part);
    }

    expect(computed(target, property)).toBe("0px");
  }

  expect(computed(page.getByText("Actions").element(), "justify-content")).toBe("space-between");
  const hidden = panel.querySelectorAll("[hidden]");
  expect(hidden.length).toBe(4);

  for (const part of hidden) {
    expect(computed(part, "display")).toBe("none");
  }
});

test("a hidden dialog does not block the page and a hidden button stays hidden", () => {
  const trigger = render(
    <SideModalContainer defaultOpen>
      <SideModalButton hidden>Chat</SideModalButton>
      <SideModal aria-label="Live chat" hidden>
        <SideModalHeader i18nDismissLabel="Fermer" />
      </SideModal>
    </SideModalContainer>,
  );

  expect(computed(trigger, "display")).toBe("none");
  expect(trigger.closest("[inert]")).toBeNull();
  expect(dialog.query()).toBeNull();
});
