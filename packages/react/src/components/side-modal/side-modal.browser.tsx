import { DialogTrigger } from "react-aria-components/Dialog";
import { createRef, useState } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { darkTheme, lightTheme } from "../../tokens/index.ts";
import { Button } from "../button/index.ts";
import { Modal } from "../modal/index.ts";
import {
  SideModal,
  SideModalBody,
  SideModalFooter,
  SideModalFooterActions,
  SideModalHeader,
  SideModalHeading,
} from "./index.ts";

const dialog = page.getByRole("dialog", { name: "Live chat" });

const close = page.getByRole("button", { name: "Fermer" });

test("the trigger controls the named dialog, confines focus and restores it on Escape", async () => {
  const ref = createRef<HTMLElement>();
  const press = vi.fn();

  const trigger = render(
    <DialogTrigger>
      <Button onPress={press}>Chat</Button>
      <SideModal aria-label="Live chat" ref={ref}>
        <SideModalHeader i18nDismissLabel="Fermer">
          <SideModalHeading>Live chat</SideModalHeading>
        </SideModalHeader>
        <SideModalBody>
          <Button>Reply</Button>
        </SideModalBody>
      </SideModal>
    </DialogTrigger>,
  );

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
  const [isOpen, setOpen] = useState(false);

  return (
    <>
      <Button onPress={() => setOpen(true)}>Start</Button>
      <DialogTrigger isOpen={isOpen} onOpenChange={setOpen}>
        <Button>Chat</Button>
        <SideModal aria-label="Live chat" isKeyboardDismissDisabled>
          <SideModalHeader i18nDismissLabel="Fermer" />
          <SideModalBody>
            <Button slot="close">End</Button>
          </SideModalBody>
        </SideModal>
      </DialogTrigger>
    </>
  );
}

test("controlled state restores focus to the actual opener", async () => {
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
    <DialogTrigger defaultOpen>
      <Button>Chat</Button>
      <SideModal aria-label="Live chat">
        <SideModalHeader i18nDismissLabel="Fermer" />
        <SideModalBody>
          <DialogTrigger>
            <Button>Details</Button>
            <SideModal aria-label="Details">
              <SideModalHeader i18nDismissLabel="Back" />
            </SideModal>
          </DialogTrigger>
        </SideModalBody>
      </SideModal>
    </DialogTrigger>,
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
    <DialogTrigger defaultOpen>
      <Button>Chat</Button>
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
    </DialogTrigger>,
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
    <DialogTrigger defaultOpen>
      <Button>Chat</Button>
      <SideModal
        aria-label="Live chat"
        className="chat"
        color="colorTextWeak"
        fontSize="fontSize40"
        width="size60"
      >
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
    </DialogTrigger>,
  );
  await expect.element(dialog).toHaveFocus();
  const panel = dialog.element();
  expect(panel).toHaveClass("chat");
  expect(computed(panel, "color")).toBe(resolve("color", lightTheme.textColors.colorTextWeak));
  expect(computed(panel, "font-size")).toBe(resolve("font-size", lightTheme.fontSizes.fontSize40));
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

test("a hidden dialog clears defaultOpen and activation without blocking the page", async () => {
  const trigger = render(
    <DialogTrigger defaultOpen>
      <Button>Chat</Button>
      <SideModal aria-label="Live chat" hidden>
        <SideModalHeader i18nDismissLabel="Fermer" />
      </SideModal>
    </DialogTrigger>,
  );

  expect(trigger.closest("[inert]")).toBeNull();
  expect(dialog.query()).toBeNull();
  expect(trigger).toHaveAttribute("aria-expanded", "false");
  await page.getByRole("button", { name: "Chat" }).click();
  expect(trigger).toHaveAttribute("aria-expanded", "false");
  expect(trigger).not.toHaveAttribute("aria-controls");
  expect(trigger).toHaveFocus();
});

test("a standalone controlled dialog uses its heading and requests dismissal", async () => {
  const onOpenChange = vi.fn();

  render(
    <div>
      <SideModal aria-labelledby="record" isOpen onOpenChange={onOpenChange}>
        <SideModalHeader i18nDismissLabel="Fermer">
          <SideModalHeading id="record">Record</SideModalHeading>
        </SideModalHeader>
      </SideModal>
    </div>,
  );
  const record = page.getByRole("dialog", { name: "Record" });
  await expect.element(record).toHaveFocus();
  await close.click();
  expect(onOpenChange).toHaveBeenCalledWith(false);
  await expect.element(record).toBeVisible();
});

test.each([
  ["light", lightTheme, lightTheme.textColors.colorText],
  ["dark", darkTheme, darkTheme.textColors.colorText],
  ["brand", lightTheme, "rgb(1 2 3)"],
] as const)(
  "plain text in the body portal uses %s typography and color",
  async (name, theme, color) => {
    render(
      <div style={{ color: "red", fontFamily: "monospace" }}>
        <SideModal aria-label="Live chat" data-panda-theme={name} defaultOpen>
          <SideModalBody>Messages</SideModalBody>
        </SideModal>
      </div>,
    );
    await expect.element(dialog).toHaveFocus();
    const body = page.getByText("Messages").element();
    expect(computed(body, "color")).toBe(resolve("color", color));
    expect(computed(body, "font-family")).toBe(resolve("font-family", theme.fonts.fontFamilyText));
    expect(computed(body, "font-size")).toBe(resolve("font-size", theme.fontSizes.fontSize30));
    expect(computed(body, "line-height")).toBe(
      resolve("line-height", theme.lineHeights.lineHeight30),
    );
  },
);

test.each(["no header", "hidden header", "no body", "hidden body"])(
  "footer stays at the bottom with %s",
  async (mode) => {
    const footer = createRef<HTMLDivElement>();
    render(
      <div>
        <SideModal aria-label="Live chat" defaultOpen>
          {mode !== "no header" && (
            <SideModalHeader hidden={mode === "hidden header"} i18nDismissLabel="Fermer" />
          )}
          {mode !== "no body" && (
            <SideModalBody hidden={mode === "hidden body"}>Messages</SideModalBody>
          )}
          <SideModalFooter ref={footer}>
            <Button slot="close">Done</Button>
          </SideModalFooter>
        </SideModal>
      </div>,
    );
    await expect.element(dialog).toHaveFocus();
    const panel = dialog.element().getBoundingClientRect();
    expect(footer.current?.getBoundingClientRect().bottom).toBe(panel.bottom);
    const action = page.getByRole("button", { name: "Done" }).element();
    const padding = Number.parseFloat(resolve("padding-bottom", lightTheme.spacings.space90));
    expect(panel.bottom - action.getBoundingClientRect().bottom).toBeCloseTo(padding);
  },
);

function HideableChat({ controlled }: { controlled: boolean }) {
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onPress={() => setHidden(false)}>Enable preview</Button>
      <DialogTrigger {...(controlled ? { isOpen: open, onOpenChange: setOpen } : {})}>
        <Button>Chat</Button>
        <SideModal aria-label="Live chat" hidden={hidden}>
          <SideModalBody>
            <Button onPress={() => setHidden(true)}>Hide preview</Button>
          </SideModalBody>
        </SideModal>
      </DialogTrigger>
    </>
  );
}

test.each([true, false])(
  "hiding an open dialog restores focus and clears the trigger (controlled: %s)",
  async (controlled) => {
    render(<HideableChat controlled={controlled} />);
    const trigger = page.getByRole("button", { name: "Chat" });
    await trigger.click();
    await page.getByText("Hide preview").click();
    await expect.element(trigger).toHaveFocus();
    await expect.element(trigger).toHaveAttribute("aria-expanded", "false");
    await page.getByText("Enable preview").click();
    expect(dialog.query()).toBeNull();
    await trigger.click();
    await expect.element(dialog).toHaveFocus();
  },
);

test("a hidden dialog asks once when a controlled trigger keeps its open state", () => {
  const onOpenChange = vi.fn();

  const trigger = render(
    <DialogTrigger isOpen onOpenChange={onOpenChange}>
      <Button>Chat</Button>
      <SideModal aria-label="Live chat" hidden />
    </DialogTrigger>,
  );

  expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(false);
  expect(trigger).toHaveAttribute("aria-expanded", "true");
  expect(dialog.query()).toBeNull();
});

test.each(["bare", "triggered"])(
  "a hidden %s child leaves the parent open and dismissible",
  async (mode) => {
    const child = <SideModal aria-label="Details" hidden />;

    const opener = render(
      <DialogTrigger>
        <Button>Open record</Button>
        <SideModal aria-label="Record">
          <SideModalHeader i18nDismissLabel="Close record" />
          <SideModalBody>
            {mode === "bare" ? (
              child
            ) : (
              <DialogTrigger defaultOpen>
                <Button>Show details</Button>
                {child}
              </DialogTrigger>
            )}
          </SideModalBody>
        </SideModal>
      </DialogTrigger>,
    );

    const record = page.getByRole("dialog", { name: "Record" });
    const open = page.getByRole("button", { name: "Open record" });

    await open.click();
    expect(opener).toHaveAttribute("aria-expanded", "true");
    await expect.element(record).toHaveFocus();
    expect(page.getByRole("dialog", { name: "Details" }).query()).toBeNull();

    if (mode === "triggered") {
      const details = page.getByRole("button", { name: "Show details" });
      await expect.element(details).toHaveAttribute("aria-expanded", "false");
      await details.click();
      await expect.element(details).toHaveAttribute("aria-expanded", "false");
      await expect.element(details).toHaveFocus();
    }

    await page.getByRole("button", { name: "Close record" }).click();
    await expect.element(open).toHaveFocus();
    await open.click();
    await expect.element(record).toHaveFocus();
    await userEvent.keyboard("{Escape}");
    await expect.element(open).toHaveFocus();
    expect(opener).toHaveAttribute("aria-expanded", "false");
  },
);

test("a hidden side modal does not request dismissal of a standalone modal", async () => {
  const dismiss = vi.fn();

  render(
    <div>
      <Modal aria-label="Record" isOpen onDismiss={dismiss}>
        <Button>Save</Button>
        <SideModal aria-label="Details" hidden />
      </Modal>
    </div>,
  );

  await expect.element(page.getByRole("dialog", { name: "Record" })).toBeVisible();
  expect(dismiss).not.toHaveBeenCalled();
});

test("render props still close the parent when it contains a hidden dialog", async () => {
  render(
    <DialogTrigger>
      <Button>Open record</Button>
      <SideModal aria-label="Record">
        {({ close: closeRecord }) => (
          <SideModalBody>
            <SideModal aria-label="Details" hidden />
            <Button onPress={closeRecord}>Finish</Button>
          </SideModalBody>
        )}
      </SideModal>
    </DialogTrigger>,
  );

  const open = page.getByRole("button", { name: "Open record" });
  await open.click();
  await page.getByRole("button", { name: "Finish" }).click();
  await expect.element(open).toHaveFocus();
});
