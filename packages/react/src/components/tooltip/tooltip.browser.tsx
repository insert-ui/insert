import { createRef, useState } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { lightTheme } from "../../tokens/index.ts";
import { Button } from "../button/index.ts";
import { Anchor } from "../anchor/index.ts";
import { Tooltip, useTooltipState } from "./index.ts";

const tip = page.getByRole("tooltip");

test("keyboard focus adds a description, Escape removes only that description and activation still works", async () => {
  const child = createRef<HTMLButtonElement>();
  const ref = createRef<HTMLElement>();

  const focus = vi.fn();
  const blur = vi.fn();
  const press = vi.fn();

  const button = render(
    <div>
      <span id="help">Format</span>
      <Tooltip baseId="hint" ref={ref} text="Save changes.">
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
      </Tooltip>
    </div>,
  );

  expect(child.current).toBe(button);
  expect(ref.current).toBe(button);
  await userEvent.tab();
  await expect.element(tip).toHaveTextContent("Save changes.");
  expect(button).toHaveAttribute("aria-describedby", "help hint");
  expect(tip.element().id).toBe("hint");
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
      <Tooltip text="Account details.">
        <Anchor href="#details">Account</Anchor>
      </Tooltip>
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
        <Tooltip text="Search saved files.">
          <button type="button">Search</button>
        </Tooltip>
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
    <Tooltip text="Description" visible>
      <button style={{ position: "fixed", top: 0 }} type="button">
        Save
      </button>
    </Tooltip>,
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
  const state = useTooltipState({ baseId: "external", gutter: 28, placement: "right" });

  return (
    <>
      <Tooltip baseId="ignored" placement="bottom" state={state} text="Search files." visible>
        <Button>Find</Button>
      </Tooltip>
      <div>
        <Button onPress={state.show}>Show</Button>
        <Button onPress={state.hide}>Hide</Button>
        <Button onPress={state.toggle}>Toggle</Button>
        <Button
          onPress={() => {
            state.setBaseId("moved");
            state.place("bottom-start");
            state.setVisible(true);
          }}
        >
          Move
        </Button>
      </div>
    </>
  );
}

test("a supplied state owns visibility, ID, side and gutter without moving focus", async () => {
  const trigger = render(<ExternalControls />);
  await expect.element(tip).not.toBeInTheDocument();
  const show = page.getByRole("button", { name: "Show" });
  await show.click();
  await expect.element(tip).toHaveAttribute("data-placement", "right");
  expect(tip.element().id).toBe("external");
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
  expect(tip.element().id).toBe("moved");
  expect(trigger).toHaveAttribute("aria-describedby", "moved");
  await page.getByRole("button", { name: "Toggle" }).click();
  await expect.element(tip).not.toBeInTheDocument();
  expect(trigger).not.toHaveAttribute("aria-describedby");
});

test("shortcut rows use inverse keys and accept surface overrides", async () => {
  render(
    <Tooltip
      actionHeader="Search"
      className="keys"
      keyCombinationsActions={[
        { eventKeyCombination: ["Command", "K"], name: "Mac" },
        { disabled: true, eventKeyCombination: ["Control", "K"], name: "Windows" },
      ]}
      paddingX="space20"
      style={{ borderRadius: 1 }}
      visible
    >
      <Button>Search</Button>
    </Tooltip>,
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
    <Tooltip display="flex" hidden text="Hidden" visible>
      <Button>Save</Button>
    </Tooltip>,
  );
  expect(document.querySelector('[role="tooltip"]')).not.toBeVisible();
});

function CopyExample() {
  const [label, setLabel] = useState("Copy");

  return (
    <div style={{ padding: 100 }}>
      <Tooltip placement="left" text={label} visible>
        <Button data-target>Copy</Button>
      </Tooltip>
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
      <Tooltip text="Save changes.">
        <Button>Save</Button>
      </Tooltip>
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
