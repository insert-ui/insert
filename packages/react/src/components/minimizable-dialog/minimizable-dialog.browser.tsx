import { Focusable } from "react-aria-components/Tooltip";
import { useState } from "react";
import { Button } from "../button/index.ts";
import { DialogTrigger } from "react-aria-components/Dialog";
import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render } from "../../../browser-setup/render.ts";
import { Tooltip, TooltipTrigger } from "../tooltip/index.ts";
import { MinimizableDialog, MinimizableDialogHeader, MinimizableDialogContent } from "./index.ts";

const dialog = page.getByRole("dialog", { name: "Chat" });

const toggle = page.getByRole("button", { name: "Réduire" });

const close = page.getByRole("button", { name: "Fermer" });

const header = (
  <MinimizableDialogHeader i18nDismissLabel="Fermer" i18nMinimizeLabel="Réduire">
    Chat
  </MinimizableDialogHeader>
);

test("minimize keeps the draft and keyboard focus, Tab reaches the page and dismiss returns to the opener", async () => {
  const button = createRef<HTMLButtonElement>();
  const frame = createRef<HTMLElement>();
  const content = createRef<HTMLDivElement>();
  const press = vi.fn();
  render(
    <div>
      <DialogTrigger>
        <Button onPress={press} ref={button}>
          Open
        </Button>
        <MinimizableDialog aria-label="Chat" ref={frame}>
          {header}
          <MinimizableDialogContent display="flex" ref={content} style={{ display: "grid" }}>
            <input aria-label="Draft" />
          </MinimizableDialogContent>
        </MinimizableDialog>
      </DialogTrigger>
      <button type="button">Next</button>
    </div>,
  );
  await userEvent.tab();
  await userEvent.keyboard("{Enter}");
  await expect.element(dialog).toHaveFocus();
  await expect.element(page.getByRole("group", { name: "Chat" })).toBeVisible();
  expect(press).toHaveBeenCalledOnce();
  expect(frame.current).toBe(dialog.element());
  expect(button.current).toHaveAttribute("aria-expanded", "true");
  expect(computed(dialog.element(), "position")).toBe("fixed");
  const draft = page.getByRole("textbox");
  await draft.fill("Hello");
  await userEvent.tab({ shift: true });
  await expect.element(close).toHaveFocus();
  await userEvent.tab({ shift: true });
  await userEvent.keyboard(" ");
  await expect.element(toggle).toHaveAttribute("aria-pressed", "true");
  expect(computed(toggle.element(), "outline-style")).toBe("solid");
  await expect.element(toggle).toHaveFocus();
  expect(content.current).not.toBeVisible();
  expect(dialog.element().getBoundingClientRect().bottom).toBe(window.innerHeight);
  await userEvent.keyboard("{Enter}");
  await expect.element(toggle).toHaveFocus();
  await expect.element(toggle).toHaveAttribute("aria-pressed", "false");
  await expect.element(toggle).toHaveAccessibleName("Réduire");
  await expect.element(close).toHaveAccessibleName("Fermer");
  await expect.element(draft).toHaveValue("Hello");
  expect(computed(draft.element().parentElement!, "display")).toBe("grid");
  await draft.click();
  await userEvent.tab();
  const next = page.getByRole("button", { name: "Next" });
  await expect.element(next).toHaveFocus();
  await next.click();
  await userEvent.keyboard("{Escape}");
  await expect.element(dialog).toBeVisible();
  await close.click();
  await expect.element(dialog).not.toBeInTheDocument();
  await expect.element(page.getByRole("button", { name: "Open" })).toHaveFocus();
});

test("Escape closes the tooltip before the dialog", async () => {
  render(
    <DialogTrigger>
      <Button>Open</Button>
      <MinimizableDialog aria-label="Chat">
        {header}
        <MinimizableDialogContent>
          <TooltipTrigger>
            <Focusable>
              <button type="button">Send</button>
            </Focusable>
            <Tooltip>Send draft</Tooltip>
          </TooltipTrigger>
        </MinimizableDialogContent>
      </MinimizableDialog>
    </DialogTrigger>,
  );
  const open = page.getByRole("button", { name: "Open" });
  await open.click();
  await expect.element(dialog).toHaveFocus();
  await userEvent.tab();
  await userEvent.tab();
  await userEvent.tab();
  const tip = page.getByRole("tooltip");
  await expect.element(tip).toBeVisible();
  await userEvent.keyboard("{Escape}");
  await expect.element(tip).not.toBeInTheDocument();
  await expect.element(dialog).toBeVisible();
  await userEvent.keyboard("{Escape}");
  await expect.element(dialog).not.toBeInTheDocument();
  await expect.element(open).toHaveFocus();
});

test("controlled minimization works, RTL places the panel on the left and app styles reach each part", async () => {
  const title = createRef<HTMLDivElement>();

  function External() {
    const [minimized, setMinimized] = useState(true);

    return (
      <div dir="rtl">
        <DialogTrigger defaultOpen>
          <Button display="grid">Open</Button>
          <MinimizableDialog
            aria-label="Chat"
            isMinimized={minimized}
            onMinimizedChange={setMinimized}
            width="size30"
          >
            <MinimizableDialogHeader
              display="grid"
              i18nDismissLabel="Fermer"
              i18nMinimizeLabel="Réduire"
              ref={title}
            >
              Chat
            </MinimizableDialogHeader>
            <MinimizableDialogContent display="flex">Draft</MinimizableDialogContent>
          </MinimizableDialog>
        </DialogTrigger>
        <button onClick={() => setMinimized(false)} type="button">
          Restore
        </button>
        <button onClick={() => setMinimized(true)} type="button">
          Collapse
        </button>
      </div>
    );
  }

  render(<External />);
  expect(dialog.element().getBoundingClientRect().left).toBe(24);
  expect(computed(page.getByText("Open").element().closest("button")!, "display")).toBe("grid");
  expect(computed(title.current!, "display")).toBe("grid");
  await expect.element(page.getByText("Draft")).not.toBeVisible();
  await page.getByText("Restore").click();
  await expect.element(toggle).toHaveFocus();
  expect(computed(page.getByText("Draft").element(), "display")).toBe("flex");
  await page.getByText("Collapse").click();
  await expect.element(toggle).toHaveFocus();
  await expect.element(page.getByText("Draft")).not.toBeVisible();
  await close.click();
  await page.getByRole("button", { name: "Open" }).click();
  await expect.element(toggle).toHaveAttribute("aria-pressed", "true");
  await expect.element(page.getByText("Draft")).not.toBeVisible();
});

test("a controlled opener requests changes and honors a cancelled Escape", async () => {
  const change = vi.fn();
  render(
    <DialogTrigger isOpen onOpenChange={change}>
      <Button>Toggle</Button>
      <MinimizableDialog aria-label="Chat">
        {header}
        <input aria-label="Search" onKeyDown={(event) => event.preventDefault()} />
        <MinimizableDialogContent display="flex" hidden>
          Details
        </MinimizableDialogContent>
      </MinimizableDialog>
    </DialogTrigger>,
  );
  await expect.element(dialog).toHaveFocus();
  await expect.element(page.getByText("Details")).not.toBeVisible();
  await page.getByRole("textbox").click();
  await userEvent.keyboard("{Escape}");
  expect(change).not.toHaveBeenCalled();
  await close.click();
  expect(change).toHaveBeenCalledWith(false);
  await expect.element(dialog).toBeVisible();
});

test("Escape dismisses a nested native popover before the chat", async () => {
  render(
    <DialogTrigger defaultOpen>
      <Button>Open</Button>
      <MinimizableDialog aria-label="Chat">
        {header}
        <MinimizableDialogContent>
          <button popoverTarget="choices" type="button">
            Choices
          </button>
          <div id="choices" popover="auto">
            <button type="button">Select</button>
          </div>
        </MinimizableDialogContent>
      </MinimizableDialog>
    </DialogTrigger>,
  );
  await page.getByText("Choices").click();
  await userEvent.tab();
  await expect.element(page.getByText("Select")).toHaveFocus();
  await userEvent.keyboard("{Escape}");
  await expect.element(page.getByText("Select")).not.toBeVisible();
  await expect.element(dialog).toBeVisible();
  await userEvent.keyboard("{Escape}");
  await expect.element(dialog).not.toBeInTheDocument();
});

test("dialog actions stay independent of the trigger and the render prop closes it", async () => {
  const send = vi.fn();
  render(
    <DialogTrigger>
      <Button>Open</Button>
      <MinimizableDialog aria-label="Chat">
        {({ close: dismiss }) => (
          <>
            {header}
            <MinimizableDialogContent>
              <Button onPress={send}>Send</Button>
              <Button onPress={dismiss}>Done</Button>
            </MinimizableDialogContent>
          </>
        )}
      </MinimizableDialog>
    </DialogTrigger>,
  );
  const open = page.getByRole("button", { name: "Open" });
  await open.click();
  await expect.element(open).toHaveAttribute("aria-controls", dialog.element().id);
  await page.getByRole("button", { name: "Send" }).click();
  expect(send).toHaveBeenCalledOnce();
  await expect.element(dialog).toBeVisible();
  await page.getByRole("button", { name: "Done" }).click();
  await expect.element(dialog).not.toBeInTheDocument();
  await expect.element(open).toHaveFocus();
});

test.each([undefined, true])(
  "reopening starts with defaultMinimized %s",
  async (defaultMinimized) => {
    const change = vi.fn();
    render(
      <DialogTrigger>
        <Button>Open</Button>
        <MinimizableDialog
          aria-label="Chat"
          defaultMinimized={defaultMinimized}
          onMinimizedChange={change}
        >
          {header}
          <MinimizableDialogContent>Draft</MinimizableDialogContent>
        </MinimizableDialog>
      </DialogTrigger>,
    );
    const open = page.getByRole("button", { name: "Open" });
    await open.click();
    await toggle.click();
    await expect.element(toggle).toHaveAttribute("aria-pressed", String(!defaultMinimized));
    await close.click();
    await expect.element(open).toHaveFocus();
    await open.click();
    await expect.element(dialog).toHaveFocus();
    await expect.element(toggle).toHaveAttribute("aria-pressed", String(Boolean(defaultMinimized)));
    expect(page.getByText("Draft").element().checkVisibility()).toBe(!defaultMinimized);
    expect(change).toHaveBeenCalledExactlyOnceWith(!defaultMinimized);
  },
);
