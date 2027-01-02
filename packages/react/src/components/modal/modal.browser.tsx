import { createRef, useRef, useState } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { Button } from "../button/index.ts";
import { Input } from "../input/index.ts";
import {
  Modal,
  ModalBody,
  ModalFooter,
  ModalFooterActions,
  ModalHeader,
  ModalHeading,
  ModalDialogOverlay,
  ModalDialogContent,
} from "./index.ts";

function Example() {
  const [open, setOpen] = useState(false);
  const [nested, setNested] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  return (
    <div>
      <Button onPress={() => setOpen(true)}>Open</Button>
      <Modal ariaLabelledby="title" isOpen={open} onDismiss={() => setOpen(false)}>
        <ModalHeader i18nDismissLabel="Cerrar">
          <ModalHeading id="title">Project</ModalHeading>
        </ModalHeader>
        <ModalBody>
          <Button onPress={() => setNested(true)}>Rename</Button>
          <Modal
            aria-label="Rename project"
            initialFocusRef={input}
            isOpen={nested}
            onDismiss={() => setNested(false)}
          >
            <ModalHeader i18nDismissLabel="Close">Rename</ModalHeader>
            <ModalBody>
              <Input aria-label="Name" ref={input} />
            </ModalBody>
          </Modal>
        </ModalBody>
      </Modal>
    </div>
  );
}

test("Tab stays inside the named dialog and Escape restores focus one layer at a time", async () => {
  render(<Example />);
  const trigger = page.getByRole("button", { name: "Open" });
  await trigger.click();
  const dialog = page.getByRole("dialog", { name: "Project" });
  await expect.element(dialog).toBeVisible();
  const close = page.getByRole("button", { name: "Cerrar" });
  await expect.element(close).toHaveFocus();
  expect(trigger.element().closest('[inert],[aria-hidden="true"]')).not.toBeNull();
  await userEvent.tab({ shift: true });
  const rename = page.getByRole("button", { name: "Rename" });
  await expect.element(rename).toHaveFocus();
  await userEvent.tab();
  await expect.element(close).toHaveFocus();
  await rename.click();
  await expect.element(page.getByRole("textbox", { name: "Name" })).toHaveFocus();
  expect(dialog.element().closest('[inert],[aria-hidden="true"]')).not.toBeNull();
  await userEvent.keyboard("{Escape}");
  await expect.element(rename).toHaveFocus();
  await userEvent.keyboard("{Escape}");
  await expect.element(trigger).toHaveFocus();
  await trigger.click();
  await close.click();
  await expect.element(trigger).toHaveFocus();
});

test("overlay clicks dismiss without activating the page and dialog events reach the consumer", async () => {
  const background = vi.fn();
  const dismiss = vi.fn();
  const click = vi.fn();
  const ref = createRef<HTMLElement>();
  render(
    <div>
      <Button onPress={background}>Page</Button>
      <ModalDialogOverlay data-testid="overlay" isOpen onDismiss={dismiss}>
        <ModalDialogContent
          aria-labelledby="name"
          borderRadius="borderRadius0"
          className="custom"
          onClick={click}
          ref={ref}
          role="alertdialog"
          size="wide"
          style={{ padding: 7 }}
        >
          <ModalHeading as="h3" id="name">
            Remove
          </ModalHeading>
          <ModalBody>Confirm</ModalBody>
        </ModalDialogContent>
      </ModalDialogOverlay>
    </div>,
  );
  const dialog = page.getByRole("alertdialog", { name: "Remove" });
  await expect.element(dialog).toBeVisible();
  expect(ref.current).toBe(dialog.element());
  expect(dialog.element()).toHaveClass("custom");
  expect(computed(dialog.element(), "padding")).toBe("7px");
  expect(computed(dialog.element(), "border-radius")).toBe("0px");
  await dialog.click();
  expect(click).toHaveBeenCalledOnce();
  expect(dismiss).not.toHaveBeenCalled();
  await page.getByTestId("overlay").click({ position: { x: 2, y: 2 } });
  expect(dismiss).toHaveBeenCalledOnce();
  expect(background).not.toHaveBeenCalled();
});

test("footer groups align, wrap and respect hidden and style overrides", () => {
  const footer = render(
    <ModalFooter padding="space0">
      <ModalFooterActions justify="start">Back</ModalFooterActions>
      <ModalFooterActions>Save</ModalFooterActions>
      <ModalFooterActions hidden>Hidden actions</ModalFooterActions>
      <ModalFooter hidden>Hidden footer</ModalFooter>
    </ModalFooter>,
  );

  expect(computed(footer, "padding")).toBe("0px");
  expect(computed(page.getByText("Back").element(), "justify-content")).toBe(
    resolve("justify-content", "flex-start"),
  );
  expect(computed(page.getByText("Save").element(), "justify-content")).toBe(
    resolve("justify-content", "flex-end"),
  );
  expect(computed(page.getByText("Save").element(), "flex-wrap")).toBe("wrap");
  expect(computed(page.getByText("Hidden actions").element(), "display")).toBe("none");
  expect(computed(page.getByText("Hidden footer").element(), "display")).toBe("none");
});

test("wide dialogs fall back to default width and pin to the bottom on small screens", async () => {
  await page.viewport(960, 600);
  render(
    <div>
      <Modal aria-label="Details" isOpen onDismiss={vi.fn()} size="wide">
        <ModalHeader data-testid="header" i18nDismissLabel="Dismiss" padding="space0">
          <ModalHeading marginBottom="space30">Details</ModalHeading>
        </ModalHeader>
        <ModalBody data-testid="body" paddingX="space0">
          <div style={{ height: 900 }}>Long content</div>
        </ModalBody>
      </Modal>
    </div>,
  );
  const dialog = page.getByRole("dialog", { name: "Details" });
  await expect.element(dialog).toBeVisible();
  const body = page.getByTestId("body").element();
  expect(computed(page.getByTestId("header").element(), "padding")).toBe("0px");
  expect(computed(body, "padding-left")).toBe("0px");
  expect(body.scrollHeight).toBeGreaterThan(body.clientHeight);
  expect(computed(dialog.element(), "height")).toBe("540px");
  expect(computed(dialog.element(), "width")).toBe("816px");
  await page.viewport(720, 600);
  expect(computed(dialog.element(), "width")).toBe("608px");
  await page.viewport(360, 600);
  expect(computed(dialog.element(), "width")).toBe("360px");
  await expect.poll(() => dialog.element().getBoundingClientRect().bottom).toBe(600);
});

test("hidden headings stay hidden and a hidden modal leaves the page available", () => {
  const target = render(
    <div>
      <ModalHeading hidden>Hidden title</ModalHeading>
      <Modal aria-label="Hidden dialog" hidden isOpen onDismiss={vi.fn()}>
        <ModalBody>Details</ModalBody>
      </Modal>
    </div>,
  );

  expect(computed(page.getByText("Hidden title").element(), "display")).toBe("none");
  expect(page.getByRole("dialog").query()).toBeNull();
  expect(target.closest("[inert]")).toBeNull();
});
