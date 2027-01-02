import { createRef } from "react";
import {
  UNSTABLE_ToastQueue as ToastQueue,
  UNSTABLE_ToastList as ToastList,
} from "react-aria-components/Toast";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { lightTheme } from "../../tokens/index.ts";
import { Toast, ToastRegion } from "./index.ts";

test.each([
  ["neutral", "Neutral", "colorTextNeutral"],
  ["success", "Success", "colorTextSuccess"],
  ["error", "Error", "colorTextError"],
  ["warning", "Warning", "colorTextWarningStrong"],
] as const)("%s uses semantic colors and accepts overrides", async (variant, tone, color) => {
  const queue = new ToastQueue<string>();
  queue.add("Default");
  queue.add("Custom");
  const ref = createRef<HTMLDivElement>();
  render(
    <div>
      <ToastRegion gap="space0" i18nLabel="Messages" queue={queue} ref={ref}>
        <ToastList<string>>
          {({ toast }) =>
            toast.content === "Default" ? (
              <Toast i18nDismissLabel="Close" i18nLabel={tone} toast={toast} variant={variant}>
                {toast.content}
              </Toast>
            ) : (
              <Toast
                className={({ toast }) => toast.content}
                color="colorText"
                i18nLabel={tone}
                isDismissible={false}
                padding="space0"
                style={{ opacity: 0.9 }}
                toast={toast}
                variant={variant}
              >
                {({ toast }) => toast.content}
              </Toast>
            )
          }
        </ToastList>
      </ToastRegion>
    </div>,
  );
  const message = page.getByRole("alertdialog", { name: "Default" }).element();
  expect(computed(message, "color")).toBe(resolve("color", lightTheme.textColors[color]));
  expect(computed(message, "background-color")).toBe(
    resolve("color", lightTheme.backgroundColors[`colorBackground${tone}Weakest`]),
  );
  expect(computed(message, "border-color")).toBe(
    resolve("color", lightTheme.borderColors[`colorBorder${tone}Weak`]),
  );
  expect(computed(message.querySelectorAll("svg").item(0), "color")).toBe(
    resolve("color", lightTheme.textColors[`colorTextIcon${tone}`]),
  );
  const custom = page.getByRole("alertdialog", { name: "Custom" }).element();
  expect(custom).toHaveClass("Custom");
  expect(custom.querySelector("button")).toBeNull();
  expect(computed(custom, "padding")).toBe("0px");
  expect(computed(custom, "color")).toBe(resolve("color", lightTheme.textColors.colorText));
  expect(custom).toHaveStyle({ opacity: "0.9" });
  expect(ref.current).toHaveStyle({ gap: "0px" });
});

test("each message has one alert and keyboard dismissal restores focus", async () => {
  const queue = new ToastQueue<string>();
  const onClose = vi.fn();

  const button = render(
    <>
      <button onClick={() => queue.add("Cambios guardados", { onClose })} type="button">
        Guardar
      </button>
      <ToastRegion i18nLabel="Avisos" queue={queue}>
        {({ toast }) => (
          <Toast i18nDismissLabel="Cerrar aviso" i18nLabel="Éxito" toast={toast} variant="success">
            {toast.content}
          </Toast>
        )}
      </ToastRegion>
    </>,
  );

  await userEvent.tab();
  await userEvent.keyboard("{Enter}");
  expect(button).toHaveFocus();
  await expect.element(page.getByRole("region", { name: "Avisos" })).toBeVisible();
  const first = page.getByRole("alertdialog", { name: "Cambios guardados" }).element();
  expect(first.querySelectorAll("[role=alert],[role=status],[aria-live]")).toHaveLength(1);
  await expect.element(page.getByRole("img", { name: "Éxito" })).toBeVisible();
  queue.add("Perfil actualizado");
  await expect.element(page.getByRole("alertdialog", { name: "Perfil actualizado" })).toBeVisible();
  expect(page.getByRole("alert").elements()).toHaveLength(2);
  expect(first).toBeInTheDocument();
  await userEvent.tab();
  await userEvent.tab();
  await expect.element(page.getByRole("button", { name: "Cerrar aviso" }).first()).toHaveFocus();
  await userEvent.keyboard("{Enter}");
  expect(first).toHaveFocus();
  await userEvent.tab();
  await userEvent.keyboard(" ");
  await expect.element(page.getByRole("region", { name: "Avisos" })).not.toBeInTheDocument();
  expect(button).toHaveFocus();
  expect(onClose).toHaveBeenCalledOnce();
});

test("the queue pauses a timeout during hover and focus and closes once", async () => {
  const queue = new ToastQueue<string>();
  const onClose = vi.fn();
  queue.add("Saved", { onClose, timeout: 1000 });
  render(
    <div>
      <button type="button">Return</button>
      <ToastRegion i18nLabel="Updates" queue={queue}>
        {({ toast }) => (
          <Toast i18nDismissLabel="Close" i18nLabel="Success" toast={toast} variant="success">
            {toast.content}
          </Toast>
        )}
      </ToastRegion>
    </div>,
  );
  const message = page.getByRole("alertdialog");
  await message.hover();
  await new Promise((resolve) => setTimeout(resolve, 1100));
  expect(onClose).not.toHaveBeenCalled();
  page.getByRole("button", { name: "Return" }).element().focus();
  await userEvent.tab();
  await expect.element(message).toHaveFocus();
  await page.getByRole("button", { name: "Return" }).hover();
  await new Promise((resolve) => setTimeout(resolve, 1100));
  expect(onClose).not.toHaveBeenCalled();
  await userEvent.tab({ shift: true });
  await expect.poll(() => onClose.mock.calls.length, { timeout: 2000 }).toBe(1);
  await expect.element(message).not.toBeInTheDocument();
});

test("hidden overrides display on the region and message", async () => {
  const queue = new ToastQueue<string>();
  queue.add("Saved");
  const ref = createRef<HTMLDivElement>();
  const region = createRef<HTMLDivElement>();
  render(
    <div>
      <ToastRegion hidden i18nLabel="Updates" queue={queue} ref={region}>
        {({ toast }) => (
          <Toast
            hidden
            i18nDismissLabel="Close"
            i18nLabel="Success"
            ref={ref}
            toast={toast}
            variant="success"
          >
            {toast.content}
          </Toast>
        )}
      </ToastRegion>
    </div>,
  );
  await expect.poll(() => ref.current).not.toBeNull();
  expect(region.current).toHaveStyle({ display: "none" });
  expect(ref.current).toHaveStyle({ display: "none" });
});

test("a constrained region fits the message and closes it by key", async () => {
  const queue = new ToastQueue<string>();
  const key = queue.add("Your function is currently being deployed.");

  render(
    <div>
      <ToastRegion i18nLabel="Updates" maxWidth="size30" queue={queue}>
        {({ toast }) => (
          <Toast i18nLabel="Information" isDismissible={false} toast={toast} variant="neutral">
            {toast.content}
          </Toast>
        )}
      </ToastRegion>
    </div>,
  );

  const region = page.getByRole("region", { name: "Updates" }).element();
  const message = page.getByRole("alertdialog").element();
  expect(message.clientWidth).toBeLessThanOrEqual(region.clientWidth);
  queue.close(key);
  await expect.element(page.getByRole("alertdialog")).not.toBeInTheDocument();
});
