import { createRef, useState } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render } from "../../../browser-setup/render.ts";
import { Button } from "../button/index.ts";
import { DialogTrigger, Popover, PopoverBadgeButton, PopoverDialog } from "./index.ts";

test("positions the layer relative to a stationary trigger", async () => {
  const trigger = render(
    <DialogTrigger>
      <Button>Open</Button>
      <Popover crossOffset={20} offset={25} placement="bottom start">
        <PopoverDialog aria-label="Details" i18nDismissLabel="Close">
          Details
        </PopoverDialog>
      </Popover>
    </DialogTrigger>,
  );

  await userEvent.tab();
  await userEvent.keyboard("{Enter}");
  const panel = page.getByRole("dialog", { name: "Details" });
  await expect.element(panel).toBeVisible();
  const surface = panel.element().parentElement!.getBoundingClientRect();
  const anchor = trigger.getBoundingClientRect();

  expect(surface.top - anchor.bottom).toBe(25);
  expect(surface.left - anchor.left).toBe(20);
  await userEvent.keyboard("{Escape}");
  await expect.poll(() => document.activeElement).toBe(trigger);
});

test("opens a hovered Badge by keyboard and returns focus after saving", async () => {
  const layer = createRef<HTMLElement>();
  const dialog = createRef<HTMLElement>();
  const press = vi.fn();

  const trigger = render(
    <DialogTrigger>
      <PopoverBadgeButton onPress={press} variant="new">
        Abrir
      </PopoverBadgeButton>
      <Popover
        className={({ placement }) => "layer-" + placement}
        maxHeight={160}
        placement="bottom start"
        ref={layer}
        style={() => ({ opacity: 0.95 })}
        width="size20"
      >
        <PopoverDialog
          aria-label="Permisos"
          i18nDismissLabel="Cerrar"
          padding="space0"
          ref={dialog}
        >
          {({ close }) => <Button onPress={close}>Guardar</Button>}
        </PopoverDialog>
      </Popover>
    </DialogTrigger>,
  );

  await page.getByRole("button", { name: "Abrir" }).hover();
  await userEvent.tab();
  await userEvent.keyboard("{Enter}");
  const panel = page.getByRole("dialog", { name: "Permisos" });
  await expect.element(panel).toBeVisible();
  expect(press).toHaveBeenCalledOnce();
  expect(dialog.current).toBe(panel.element());
  expect(computed(panel.element(), "padding-top")).toBe("0px");
  const surface = panel.element().parentElement!;
  expect(surface).toBe(layer.current);
  expect(surface).toHaveClass("layer-bottom");
  expect(computed(surface, "opacity")).toBe("0.95");
  expect(computed(surface, "max-height")).toBe("160px");
  await userEvent.tab();
  const dismiss = page.getByRole("button", { name: "Cerrar" });
  await expect.element(dismiss).toHaveFocus();

  const gap =
    surface.getBoundingClientRect().right - dismiss.element().getBoundingClientRect().right;

  expect(gap).toBeGreaterThan(0);
  expect(gap).toBeLessThan(20);
  await userEvent.tab();
  await expect.element(page.getByRole("button", { name: "Guardar" })).toHaveFocus();
  await userEvent.keyboard("{Enter}");
  await expect.poll(() => document.activeElement).toBe(trigger);
});

test("Escape closes the inner dialog before the outer one", async () => {
  const outer = render(
    <DialogTrigger>
      <Button>Open</Button>
      <Popover>
        <PopoverDialog aria-label="Details" i18nDismissLabel="Close details">
          <DialogTrigger>
            <Button>Edit</Button>
            <Popover>
              <PopoverDialog aria-label="Edit" i18nDismissLabel="Cancel">
                Name
              </PopoverDialog>
            </Popover>
          </DialogTrigger>
        </PopoverDialog>
      </Popover>
    </DialogTrigger>,
  );

  await userEvent.tab();
  await userEvent.keyboard("{Space}");
  const edit = page.getByRole("button", { name: "Edit" });
  await edit.click();
  await expect.element(page.getByText("Name")).toBeVisible();
  await userEvent.keyboard("{Escape}");
  await expect.element(edit).toHaveFocus();
  await userEvent.keyboard("{Escape}");
  await expect.poll(() => document.activeElement).toBe(outer);
});

test("hidden layers and badges stay hidden with a display override", () => {
  const badge = render(
    <DialogTrigger defaultOpen>
      <PopoverBadgeButton display="flex" hidden variant="new">
        Beta
      </PopoverBadgeButton>
      <Popover display="flex" hidden>
        Details
      </Popover>
    </DialogTrigger>,
  );

  expect(badge).not.toBeVisible();
  expect(page.getByText("Details").query()).toBeNull();
});

test("keeps the dialog open when asynchronous content arrives", async () => {
  const response = Promise.withResolvers<string>();

  function Details() {
    const [result, setResult] = useState("Waiting");

    return (
      <DialogTrigger
        onOpenChange={(open) => {
          if (open) {
            void response.promise.then(setResult);
          }
        }}
      >
        <Button>Load</Button>
        <Popover>
          <PopoverDialog aria-label="Status" i18nDismissLabel="Close">
            {result}
          </PopoverDialog>
        </Popover>
      </DialogTrigger>
    );
  }

  render(<Details />);
  await page.getByText("Load").click();
  await expect.element(page.getByText("Waiting")).toBeVisible();
  response.resolve("Ready");
  await expect.element(page.getByRole("dialog", { name: "Status" })).toHaveTextContent("Ready");
});

test("a hidden Popover clears keyboard activation before it becomes visible", async () => {
  function Example() {
    const [hidden, setHidden] = useState(true);

    return (
      <>
        <DialogTrigger>
          <Button>Open</Button>
          <Popover hidden={hidden}>
            <PopoverDialog aria-label="Details" i18nDismissLabel="Close">
              Details
            </PopoverDialog>
          </Popover>
        </DialogTrigger>
        <Button onPress={() => setHidden(false)}>Reveal</Button>
      </>
    );
  }

  render(<Example />);
  const trigger = page.getByRole("button", { name: "Open" });
  await userEvent.tab();
  await expect.element(trigger).toHaveFocus();
  await userEvent.keyboard("{Enter}");
  await expect.element(trigger).toHaveAttribute("aria-expanded", "false");
  await userEvent.tab();
  await userEvent.keyboard("{Enter}");
  expect(page.getByRole("dialog").query()).toBeNull();
  await userEvent.tab({ shift: true });
  await userEvent.keyboard("{Enter}");
  await expect.element(page.getByRole("dialog", { name: "Details" })).toBeVisible();
  await userEvent.keyboard("{Escape}");
  await expect.element(trigger).toHaveFocus();
});

test("hidden nested and standalone Popovers leave the parent open", async () => {
  render(
    <DialogTrigger>
      <Button>Open</Button>
      <Popover>
        <PopoverDialog aria-label="Parent" i18nDismissLabel="Close">
          <Popover hidden>Nested</Popover>
          <Popover hidden isOpen>
            Standalone
          </Popover>
          <DialogTrigger>
            <Button>Edit</Button>
            <Popover hidden>Child</Popover>
          </DialogTrigger>
        </PopoverDialog>
      </Popover>
    </DialogTrigger>,
  );

  await userEvent.tab();
  await userEvent.keyboard("{Enter}");
  const edit = page.getByRole("button", { name: "Edit" });
  await edit.click();
  await expect.element(edit).toHaveAttribute("aria-expanded", "false");
  await expect.element(page.getByRole("dialog", { name: "Parent" })).toBeVisible();
  await userEvent.keyboard("{Escape}");
  await expect.element(page.getByRole("button", { name: "Open" })).toHaveFocus();
});
