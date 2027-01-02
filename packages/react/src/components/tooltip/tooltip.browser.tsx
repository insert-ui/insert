import { Focusable } from "react-aria-components/Tooltip";
import { createRef, useState } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { lightTheme } from "../../tokens/index.ts";
import { Button } from "../button/index.ts";
import { Anchor } from "../anchor/index.ts";
import { Tooltip, TooltipTrigger, TooltipShortcuts } from "./index.ts";

const tip = page.getByRole("tooltip");

test("hover waits for the configured opening and closing delays", async () => {
  const change = vi.fn();
  render(
    <div>
      <TooltipTrigger closeDelay={350} delay={350} onOpenChange={change}>
        <Button>Details</Button>
        <Tooltip>Account information</Tooltip>
      </TooltipTrigger>
      <Button>Next</Button>
    </div>,
  );

  await page.getByRole("button", { name: "Next" }).hover();
  await page.getByRole("button", { name: "Details" }).hover();
  expect(change).not.toHaveBeenCalled();
  await expect.element(tip).toBeVisible();
  await page.getByRole("button", { name: "Next" }).hover();
  expect(change).toHaveBeenCalledExactlyOnceWith(true);
  await expect.element(tip).not.toBeInTheDocument();
  expect(change).toHaveBeenLastCalledWith(false);
});

test("keyboard focus adds a description, Escape removes only that description and activation still works", async () => {
  const child = createRef<HTMLButtonElement>();
  const ref = createRef<HTMLDivElement>();

  const focus = vi.fn();
  const blur = vi.fn();
  const press = vi.fn();

  const button = render(
    <div>
      <button type="button">Previous</button>
      <span id="help">Format</span>
      <TooltipTrigger>
        <Button
          aria-describedby="help"
          data-target
          onBlur={blur}
          onFocus={focus}
          onPress={press}
          ref={child}
        >
          Save
        </Button>
        <Tooltip ref={ref}>Save changes.</Tooltip>
      </TooltipTrigger>
    </div>,
  );

  expect(child.current).toBe(button);
  await page.getByRole("button", { name: "Previous" }).click();

  await userEvent.tab();
  await expect.element(tip).toHaveTextContent("Save changes.");
  expect(button).toHaveAttribute("aria-describedby", `help ${tip.element().id}`);
  expect(ref.current).toBe(tip.element());
  expect(focus).toHaveBeenCalledOnce();
  await userEvent.keyboard("{Escape}");
  await expect.element(tip).not.toBeInTheDocument();
  expect(button).toHaveFocus();
  expect(button).toHaveAttribute("aria-describedby", "help");
  await userEvent.keyboard("{Enter}");
  expect(press).toHaveBeenCalledOnce();
  await userEvent.tab();
  expect(blur).toHaveBeenCalledOnce();
});

test("hover crosses the gap, then leaving or pressing closes the tooltip", async () => {
  render(
    <div>
      <TooltipTrigger>
        <Focusable>
          <Anchor href="#details">Account</Anchor>
        </Focusable>
        <Tooltip>Account details.</Tooltip>
      </TooltipTrigger>
      <button type="button">Next</button>
    </div>,
  );
  const link = page.getByRole("link");
  await page.getByRole("button").hover();
  await link.hover();
  await expect.element(tip).toBeVisible();
  await tip.hover();
  await expect.element(tip).toBeVisible();
  await page.getByRole("button").hover();
  await expect.element(tip).not.toBeInTheDocument();
  await link.hover();
  await expect.element(tip).toBeVisible();
  await link.click();
  await expect.element(tip).not.toBeInTheDocument();
});

test("one Escape dismisses the description inside a native popover", async () => {
  const panel = render(
    <>
      <button popoverTarget="panel" type="button">
        Open
      </button>
      <div data-target id="panel" popover="auto">
        <TooltipTrigger>
          <Focusable>
            <button type="button">Search</button>
          </Focusable>
          <Tooltip>Search saved files.</Tooltip>
        </TooltipTrigger>
      </div>
    </>,
  );

  await page.getByRole("button", { name: "Open" }).click();
  await userEvent.tab();
  await expect.element(tip).toBeVisible();
  await userEvent.keyboard("{Escape}");
  await expect.element(tip).not.toBeInTheDocument();
  expect(panel.matches(":popover-open")).toBe(true);
  await expect.element(page.getByRole("button", { name: "Search" })).toHaveFocus();
  await userEvent.keyboard("{Escape}");
  expect(panel.matches(":popover-open")).toBe(false);
});

test("an initially visible tooltip flips at the top edge and uses the inverse theme", async () => {
  const button = render(
    <TooltipTrigger defaultOpen>
      <Focusable>
        <button style={{ position: "fixed", top: 0 }} type="button">
          Save
        </button>
      </Focusable>
      <Tooltip>Description</Tooltip>
    </TooltipTrigger>,
  );

  await expect.element(tip).toHaveAttribute("data-placement", "bottom");
  const surface = tip.element();
  expect(surface.getBoundingClientRect().top - button.getBoundingClientRect().bottom).toBeCloseTo(
    12,
    0,
  );
  expect(computed(surface, "background-color")).toBe(
    resolve("background-color", lightTheme.backgroundColors.colorBackgroundInverseElevation),
  );
  expect(computed(surface, "z-index")).toBe("90");
  expect(computed(surface, "max-width")).toBe(resolve("max-width", lightTheme.sizings.size30));
  expect(computed(surface, "color")).toBe(resolve("color", lightTheme.textColors.colorTextInverse));
});

function ExternalControls() {
  const [isOpen, setOpen] = useState(false);
  const [moved, move] = useState(false);

  return (
    <>
      <TooltipTrigger isOpen={isOpen} onOpenChange={setOpen}>
        <Button>Find</Button>
        <Tooltip offset={28} placement={moved ? "bottom start" : "right"}>
          Search files.
        </Tooltip>
      </TooltipTrigger>
      <div>
        <Button onPress={() => setOpen(true)}>Show</Button>
        <Button onPress={() => setOpen(false)}>Hide</Button>
        <Button onPress={() => setOpen(!isOpen)}>Toggle</Button>
        <Button
          onPress={() => {
            move(true);
            setOpen(true);
          }}
        >
          Move
        </Button>
      </div>
    </>
  );
}

test("controlled visibility and positioning preserve focus on the external control", async () => {
  const trigger = render(<ExternalControls />);
  await expect.element(tip).not.toBeInTheDocument();
  const show = page.getByRole("button", { name: "Show" });
  await show.click();
  await expect.element(tip).toHaveAttribute("data-placement", "right");
  expect(trigger).toHaveAttribute("aria-describedby", tip.element().id);
  expect(
    tip.element().getBoundingClientRect().left - trigger.getBoundingClientRect().right,
  ).toBeCloseTo(28, 0);
  await expect.element(show).toHaveFocus();
  await page.getByRole("button", { name: "Hide" }).click();
  await expect.element(tip).not.toBeInTheDocument();
});

test("moving the tooltip updates the trigger description and aligned position", async () => {
  const trigger = render(<ExternalControls />);

  await page.getByRole("button", { name: "Move" }).click();
  await expect.element(tip).toHaveAttribute("data-placement", "bottom");

  expect(trigger).toHaveAttribute("aria-describedby", tip.element().id);
  await page.getByRole("button", { name: "Toggle" }).click();
  await expect.element(tip).not.toBeInTheDocument();
  expect(trigger).not.toHaveAttribute("aria-describedby");
});

test("shortcut rows use inverse keys and accept surface overrides", async () => {
  render(
    <TooltipTrigger defaultOpen>
      <Button>Search</Button>
      <Tooltip className="keys" paddingX="space20" style={{ borderRadius: 1 }}>
        <TooltipShortcuts
          actionHeader="Search"
          keyCombinationsActions={[
            { eventKeyCombination: ["Command", "K"], name: "Mac" },
            { disabled: true, eventKeyCombination: ["Control", "K"], name: "Windows" },
          ]}
        />
      </Tooltip>
    </TooltipTrigger>,
  );
  await expect.element(tip).toBeVisible();
  const surface = tip.element();
  const keys = surface.querySelectorAll("kbd");
  expect(Array.from(keys, (key) => key.textContent)).toEqual(["Command", "K", "Control", "K"]);
  expect(computed(keys.item(2), "color")).toBe(
    resolve("color", lightTheme.textColors.colorTextInverseWeak),
  );
  expect(surface).toHaveClass("keys");
  expect(computed(surface, "padding-left")).toBe(
    resolve("padding-left", lightTheme.spacings.space20),
  );
  expect(computed(surface, "border-radius")).toBe("1px");
});

test("a display override cannot expose a hidden surface", async () => {
  render(
    <TooltipTrigger defaultOpen>
      <Button>Save</Button>
      <Tooltip display="flex" hidden style={{ display: "grid" }}>
        Hidden
      </Tooltip>
    </TooltipTrigger>,
  );
  expect(document.querySelector('[role="tooltip"]')).not.toBeVisible();
});

function CopyExample() {
  const [label, setLabel] = useState("Copy");

  return (
    <div style={{ padding: 100 }}>
      <TooltipTrigger defaultOpen>
        <Button data-target>Copy</Button>
        <Tooltip placement="left">{label}</Tooltip>
      </TooltipTrigger>
      <Button onPress={() => setLabel("This command has been copied to your clipboard.")}>
        Update
      </Button>
    </div>
  );
}

test("changing the description repositions it when the original side no longer fits", async () => {
  render(<CopyExample />);
  await expect.element(tip).toHaveAttribute("data-placement", "left");
  await page.getByRole("button", { name: "Update" }).click();
  await expect.element(tip).toHaveAttribute("data-placement", "right");
  await expect.element(tip).toHaveTextContent("This command has been copied to your clipboard.");
});

test("Tab scrolls the trigger into view and subsequent scrolling dismisses the description", async () => {
  const container = render(
    <div style={{ height: 120, overflow: "auto" }}>
      <button type="button">Previous</button>
      <div style={{ height: 300 }} />
      <TooltipTrigger>
        <Button>Save</Button>
        <Tooltip>Save changes.</Tooltip>
      </TooltipTrigger>
    </div>,
  );

  const button = page.getByRole("button", { name: "Save" });
  await userEvent.tab();
  expect(container.scrollTop).toBe(0);

  const scrolled = new Promise<void>((resolveScroll) => {
    container.addEventListener("scroll", () => requestAnimationFrame(() => resolveScroll()), {
      once: true,
    });
  });

  await userEvent.tab();
  await scrolled;
  expect(container.scrollTop).toBeGreaterThan(0);
  expect(button.element()).toHaveFocus();
  expect(button.element()).toHaveAccessibleDescription("Save changes.");
  container.scrollTop -= 20;
  await expect.element(tip).not.toBeInTheDocument();
  expect(button.element()).not.toHaveAttribute("aria-describedby");
});

test("an externally opened tooltip leaves Escape available to an unrelated dialog", async () => {
  const dialog = createRef<HTMLDialogElement>();
  render(
    <>
      <ExternalControls />
      <dialog aria-label="Confirm" ref={dialog}>
        <button type="button">Cancel</button>
      </dialog>
    </>,
  );
  await page.getByRole("button", { name: "Show" }).click();
  await expect.element(tip).toBeVisible();
  dialog.current?.showModal();
  await expect.element(page.getByRole("button", { name: "Cancel" })).toHaveFocus();
  expect(document.querySelector('[role="tooltip"]')).not.toBeNull();
  await userEvent.keyboard("{Escape}");
  await expect.poll(() => dialog.current?.open).toBe(false);
});

test("focus-only triggers preserve the translated description and render props on press", async () => {
  const change = vi.fn();

  const button = render(
    <TooltipTrigger onOpenChange={change} shouldCloseOnPress={false} trigger="focus">
      <Button>Guardar</Button>
      <Tooltip
        className={({ placement }) => "side-" + placement}
        placement="bottom"
        render={(props) => <div {...props} data-custom />}
        style={({ state }) => ({ opacity: state.isOpen ? 0.9 : 0 })}
      >
        {({ state }) => state.isOpen && "Guarda los cambios."}
      </Tooltip>
    </TooltipTrigger>,
  );

  await page.getByRole("button").hover();
  expect(change).not.toHaveBeenCalled();
  await userEvent.tab();
  await expect.element(tip).toHaveClass("side-bottom");
  expect(tip.element()).toHaveAttribute("data-custom");
  expect(tip.element()).toHaveStyle({ opacity: "0.9" });
  expect(button).toHaveAccessibleDescription("Guarda los cambios.");
  await userEvent.keyboard("{Enter}");
  await expect.element(tip).toBeVisible();
  await userEvent.keyboard("{Escape}");
  expect(change).toHaveBeenLastCalledWith(false);
});

test("standalone tooltip positions against its supplied ref", async () => {
  const triggerRef = createRef<HTMLButtonElement>();
  render(
    <>
      <Button ref={triggerRef}>Guardar</Button>
      <Tooltip defaultOpen placement="bottom" triggerRef={triggerRef}>
        Guardado
      </Tooltip>
    </>,
  );
  await expect.element(tip).toHaveAttribute("data-placement", "bottom");
  await expect.element(tip).toHaveTextContent("Guardado");
});
