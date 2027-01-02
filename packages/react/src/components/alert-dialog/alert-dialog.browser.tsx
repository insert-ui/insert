import { createRef } from "react";
import { DialogTrigger } from "react-aria-components/Dialog";
import { expect, expectTypeOf, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { lightTheme } from "../../tokens/index.ts";
import { Button } from "../button/index.ts";
import { Modal, ModalBody } from "../modal/index.ts";
import { AlertDialog, type AlertDialogProps } from "./index.ts";

const labels = {
  children: "No puedes deshacer esta acción.",
  heading: "Eliminar datos",
  i18nConfirmLabel: "Eliminar",
  i18nDismissLabel: "Cancelar",
  onConfirm: (close) => close(),
} satisfies AlertDialogProps;

test("the translated warning blocks the page and returns focus after a choice", async () => {
  const confirm = vi.fn(labels.onConfirm);
  const ref = createRef<HTMLElement>();
  const overlay = createRef<HTMLDivElement>();
  render(
    <DialogTrigger>
      <Button>Abrir</Button>
      <AlertDialog
        {...labels}
        destructive
        onConfirm={confirm}
        overlayProps={{ ref: overlay }}
        ref={ref}
      />
    </DialogTrigger>,
  );
  const open = page.getByRole("button", { name: "Abrir" });
  await open.click();
  const warning = page.getByRole("alertdialog", { name: labels.heading });
  await expect.element(warning).toHaveAccessibleDescription(labels.children);
  expect(ref.current).toBe(warning.element());
  await expect.element(page.getByRole("heading", { name: labels.heading })).toBeVisible();
  expect(open.element().closest('[inert],[aria-hidden="true"]')).not.toBeNull();
  const cancel = page.getByRole("button", { name: "Cancelar" });
  const remove = page.getByRole("button", { name: "Eliminar" });
  await expect.element(warning).toHaveFocus();
  expect(computed(warning.element(), "max-width")).toBe("400px");
  expect(computed(remove.element(), "background-color")).toBe(
    resolve("background-color", lightTheme.backgroundColors.colorBackgroundDestructive),
  );
  await userEvent.tab({ shift: true });
  await expect.element(remove).toHaveFocus();
  await userEvent.tab();
  await expect.element(cancel).toHaveFocus();

  if (!overlay.current) {
    throw new Error("Missing backdrop");
  }

  await userEvent.click(overlay.current, { position: { x: 2, y: 2 } });
  await expect.element(warning).toBeVisible();
  await cancel.click();
  await expect.element(open).toHaveFocus();
  expect(confirm).not.toHaveBeenCalled();
  await open.click();
  await remove.click();
  expect(confirm).toHaveBeenCalledOnce();
  await expect.element(open).toHaveFocus();
});

test("Escape closes only the innermost layer and restores its trigger", async () => {
  render(
    <div>
      <Modal aria-label="Proyecto" isOpen onDismiss={vi.fn()}>
        <ModalBody>
          <DialogTrigger>
            <Button>Revisar</Button>
            <AlertDialog {...labels} />
          </DialogTrigger>
        </ModalBody>
      </Modal>
    </div>,
  );
  const trigger = page.getByRole("button", { name: "Revisar" });
  await expect.element(trigger).toHaveFocus();
  await userEvent.keyboard("{Enter}");
  await expect.element(page.getByRole("alertdialog")).toHaveFocus();
  await userEvent.keyboard("{Escape}");
  await expect.element(trigger).toHaveFocus();
  await expect.element(page.getByRole("dialog", { name: "Proyecto" })).toBeVisible();
});

test("a disabled confirmation stays blocked and the dialog accepts style overrides", async () => {
  render(
    <div>
      <AlertDialog
        {...labels}
        borderRadius="borderRadius0"
        className="custom"
        destructive
        isConfirmDisabled
        overlayProps={{ defaultOpen: true, isKeyboardDismissDisabled: true }}
        style={{ padding: 7 }}
      >
        {({ close }) => <Button onPress={close}>Volver</Button>}
      </AlertDialog>
    </div>,
  );
  const dialog = page.getByRole("alertdialog");
  await expect.element(dialog).toBeVisible();
  expect(computed(dialog.element(), "border-radius")).toBe("0px");
  expect(computed(dialog.element(), "padding")).toBe("7px");
  expect(dialog.element()).toHaveClass("custom");
  await expect.element(page.getByRole("button", { name: "Eliminar" })).toBeDisabled();
  await userEvent.keyboard("{Escape}");
  await page.getByRole("button", { name: "Volver" }).click();
  await expect.element(dialog).not.toBeInTheDocument();
});

test("hidden leaves the page interactive even with an explicit display", () => {
  const target = render(
    <div>
      <AlertDialog {...labels} display="flex" hidden overlayProps={{ isOpen: true }} />
    </div>,
  );

  expect(page.getByRole("alertdialog").query()).toBeNull();
  expect(target.closest("[inert]")).toBeNull();
});

test("both action labels and the heading are required", () => {
  expectTypeOf<
    Pick<AlertDialogProps, "heading" | "i18nConfirmLabel" | "i18nDismissLabel">
  >().toEqualTypeOf<{
    heading: string;
    i18nConfirmLabel: string;
    i18nDismissLabel: string;
  }>();
});

test("controlled confirmation requests closure and leaves the decision to the app", async () => {
  const onOpenChange = vi.fn();
  render(
    <div>
      <AlertDialog {...labels} overlayProps={{ isOpen: true, onOpenChange }} />
    </div>,
  );
  const confirm = page.getByRole("button", { name: labels.i18nConfirmLabel });
  await expect.element(confirm).toBeVisible();
  expect(computed(confirm.element(), "background-color")).toBe(
    resolve("background-color", lightTheme.backgroundColors.colorBackgroundPrimary),
  );
  await confirm.click();
  expect(onOpenChange).toHaveBeenCalledWith(false);
  await expect.element(page.getByRole("alertdialog")).toBeVisible();
});

test("a hidden alert leaves its trigger collapsed without closing the parent", async () => {
  const dismiss = vi.fn();
  render(
    <div>
      <Modal aria-label="Proyecto" isOpen onDismiss={dismiss}>
        <ModalBody>
          <AlertDialog {...labels} hidden />
          <DialogTrigger>
            <Button>Revisar</Button>
            <AlertDialog {...labels} hidden />
          </DialogTrigger>
        </ModalBody>
      </Modal>
    </div>,
  );
  const trigger = page.getByRole("button", { name: "Revisar" });
  await trigger.click();
  expect(trigger.element()).toHaveAttribute("aria-expanded", "false");
  expect(dismiss).not.toHaveBeenCalled();
});

test("long identifiers wrap in the heading and scrolling message", async () => {
  const identifier = "TX" + "0123456789abcdef".repeat(5);
  const message = identifier.repeat(10);
  render(
    <DialogTrigger defaultOpen>
      <Button>Abrir</Button>
      <AlertDialog {...labels} heading={identifier}>
        {message}
      </AlertDialog>
    </DialogTrigger>,
  );
  const dialog = page.getByRole("alertdialog", { name: identifier });
  await expect.element(dialog).toHaveAccessibleDescription(message);
  const heading = page.getByRole("heading", { name: identifier }).element();
  const body = page.getByText(message, { exact: true }).element();

  for (const width of [360, 1024]) {
    await page.viewport(width, 600);
    expect(heading.scrollWidth).toBe(heading.clientWidth);
    expect(body.scrollWidth).toBe(body.clientWidth);
    expect(body.scrollHeight).toBeGreaterThan(body.clientHeight);
    expect(computed(body, "overflow-y")).toBe("auto");
  }
});
