import { createRef, useState } from "react";
import { expect, test, vi } from "vitest";
import { cdp, page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { darkTheme, lightTheme } from "../../tokens/index.ts";
import { Button } from "../button/index.ts";
import { Disclosure, DisclosureHeading, DisclosureContent, useDisclosureState } from "./index.ts";

test("heading navigation, keyboard, refs and hidden content with display styles", async () => {
  const root = createRef<HTMLDivElement>();
  const trigger = createRef<HTMLButtonElement>();
  const panel = createRef<HTMLDivElement>();
  const click = vi.fn();
  render(
    <Disclosure baseId="notes" padding="space30" ref={root}>
      <DisclosureHeading
        aria-describedby="hint"
        as="h3"
        onClick={click}
        ref={trigger}
        variant="heading20"
      >
        Notes
      </DisclosureHeading>
      <DisclosureContent display="flex" ref={panel} style={{ display: "grid" }}>
        <Button>Save</Button>
      </DisclosureContent>
      <span id="hint">Project notes</span>
    </Disclosure>,
  );
  expect(root.current).toHaveAttribute("data-paste-element", "DISCLOSURE");
  expect(page.getByRole("heading", { level: 3, name: "Notes" }).element()).toContainElement(
    trigger.current,
  );
  expect(trigger.current).toHaveAccessibleDescription("Project notes");
  expect(trigger.current).toHaveAttribute("aria-controls", "notes");
  expect(panel.current).toHaveAttribute("id", "notes");
  expect(panel.current).not.toBeVisible();
  await userEvent.tab();
  expect(trigger.current).toHaveFocus();
  await userEvent.keyboard("{Enter}");
  expect(click).toHaveBeenCalledTimes(1);
  expect(trigger.current).toHaveAttribute("aria-expanded", "true");
  await expect.element(page.getByRole("button", { name: "Save" })).toBeVisible();
  expect(panel.current).toHaveStyle({ display: "grid" });
  await userEvent.keyboard("[Space]");
  await expect.poll(() => panel.current?.hidden).toBe(true);
  expect(panel.current).not.toBeVisible();
  expect(trigger.current).toHaveFocus();
  await page.getByRole("button", { name: "Notes" }).click();
  expect(click).toHaveBeenCalledTimes(3);
});

function Controlled({
  animated = false,
  open = false,
}: {
  animated?: boolean | number;
  open?: boolean;
}) {
  const state = useDisclosureState({ animated, baseId: "controlled" });
  const [visible, setVisible] = useState(open);

  function toggle() {
    setVisible((value) => !value);
  }

  return (
    <>
      <Disclosure baseId="ignored" state={{ ...state, toggle, visible }} visible>
        <DisclosureHeading as="h2" variant="heading30">
          Options
        </DisclosureHeading>
        <DisclosureContent display="flex">
          <Button onPress={toggle}>Close</Button>
        </DisclosureContent>
      </Disclosure>
      <Button aria-expanded={visible} onPress={toggle}>
        External
      </Button>
      <Button onPress={state.stopAnimation}>Stop</Button>
      <output>{state.animating ? "Changing" : "Ready"}</output>
    </>
  );
}

test("external state wins, nested actions work and focus only moves out of a closing panel", async () => {
  render(<Controlled />);
  const trigger = page.getByRole("button", { name: "Options" });
  const external = page.getByRole("button", { name: "External" });
  expect(trigger.element()).toHaveAttribute("aria-controls", "controlled");
  expect(trigger.element()).toHaveAttribute("aria-expanded", "false");
  await trigger.click();
  await userEvent.tab();
  await expect.element(page.getByRole("button", { name: "Close" })).toHaveFocus();
  await userEvent.keyboard("{Enter}");
  await expect.element(trigger).toHaveFocus();
  expect(trigger.element()).toHaveAttribute("aria-expanded", "false");
  await external.click();
  await expect.element(page.getByRole("button", { name: "Close" })).toBeVisible();
  await external.click();
  await expect.element(external).toHaveFocus();
});

test("disabled headings skip Tab unless focusable and never activate", async () => {
  const click = vi.fn();
  render(
    <div>
      {[false, true].map((focusable) => (
        <Disclosure key={String(focusable)} visible>
          <DisclosureHeading
            as="h2"
            disabled
            focusable={focusable}
            onClick={click}
            variant="heading30"
          >
            {focusable ? "Focusable" : "Disabled"}
          </DisclosureHeading>
          <DisclosureContent>Details</DisclosureContent>
        </Disclosure>
      ))}
    </div>,
  );
  expect(page.getByRole("button", { name: "Disabled" }).element()).toBeDisabled();
  await userEvent.tab();
  const button = page.getByRole("button", { name: "Focusable" }).element();
  expect(button).toHaveFocus();
  expect(button).toHaveAttribute("aria-disabled", "true");
  await userEvent.keyboard("{Enter}[Space]");

  button.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  expect(click).not.toHaveBeenCalled();
  expect(button).toHaveAttribute("aria-expanded", "true");
});

test.each([
  ["light", lightTheme],
  ["dark", darkTheme],
] as const)("contained surface, interaction and overrides in %s", async (name, theme) => {
  const group = render(
    <Disclosure data-panda-theme={name} variant="contained" visible>
      <DisclosureHeading as="h2" className="trigger" padding="space0" variant="heading40">
        Details
      </DisclosureHeading>
      <DisclosureContent display="flex" element="PANEL" padding="space0">
        Information
      </DisclosureContent>
    </Disclosure>,
  );

  const button = page.getByRole("button");
  const panel = page.getByText("Information").element();
  expect(group.querySelector(".trigger")).toBe(button.element());
  expect(computed(button.element(), "padding")).toBe("0px");
  expect(computed(button.element(), "background-color")).toBe(
    resolve("background-color", theme.backgroundColors.colorBackgroundWeak),
  );
  expect(computed(button.element(), "border-bottom-width")).toBe("0px");
  expect(panel).toHaveAttribute("data-paste-element", "PANEL");
  expect(computed(panel, "padding")).toBe("0px");
  expect(computed(panel, "border-top-width")).toBe("0px");
  expect(computed(panel, "border-bottom-width")).toBe("1px");
  await userEvent.tab();
  expect(computed(button.element(), "box-shadow")).not.toBe("none");
  await userEvent.hover(button);
  await expect
    .poll(() => computed(panel, "border-color"))
    .toBe(resolve("border-color", theme.borderColors.colorBorderWeak));
  await button.click();
  await expect.poll(() => computed(panel, "display")).toBe("none");
  expect(computed(button.element(), "border-bottom-width")).toBe("1px");
});

test.each([
  ["heading10", 40],
  ["heading20", 32],
  ["heading30", 28],
  ["heading40", 24],
  ["heading50", 20],
  ["heading60", 20],
] as const)("%s keeps its chevron size and heading typography", (variant, width) => {
  const root = render(
    <Disclosure>
      <DisclosureHeading as="h2" variant={variant}>
        Section
      </DisclosureHeading>
      <DisclosureContent>Content</DisclosureContent>
    </Disclosure>,
  );

  const button = page.getByRole("button").element();
  expect(computed(button, "font-size")).toBe(
    computed(page.getByRole("heading").element(), "font-size"),
  );
  expect(root.querySelector("svg")?.getBoundingClientRect().width).toBe(width);
  expect(computed(button, "border-width")).toBe("0px");
});

function Actions() {
  const state = useDisclosureState({ animated: 50 });

  return (
    <>
      <Disclosure state={state}>
        <DisclosureHeading as="h2" variant="heading30">
          Panel
        </DisclosureHeading>
        <DisclosureContent>
          <Button onPress={state.hide}>Hide panel</Button>
        </DisclosureContent>
      </Disclosure>
      <Button onPress={state.show}>Show panel</Button>
      <Button onPress={() => state.setVisible(false)}>Reset</Button>
      <output>{state.animating ? "Changing" : "Ready"}</output>
    </>
  );
}

test("hook actions expose the panel, finish the fade and restore focus", async () => {
  render(<Actions />);
  await page.getByRole("button", { name: "Show panel" }).click();
  const hide = page.getByRole("button", { name: "Hide panel" });
  await expect.element(hide).toBeVisible();
  await hide.click();
  await expect.element(page.getByRole("button", { exact: true, name: "Panel" })).toHaveFocus();
  await expect.element(page.getByRole("status")).toHaveTextContent("Ready");
  await expect.element(hide).not.toBeInTheDocument();
  await page.getByRole("button", { name: "Show panel" }).click();
  await page.getByRole("button", { name: "Reset" }).click();
  await expect.element(hide).not.toBeInTheDocument();
});

test("hidden parts stay hidden and responsive overrides keep the base styles", async () => {
  const group = render(
    <div>
      <Disclosure display="grid" hidden>
        <DisclosureHeading as="h2" variant="heading30">
          Hidden section
        </DisclosureHeading>
        <DisclosureContent>Hidden text</DisclosureContent>
      </Disclosure>
      <Disclosure visible>
        <DisclosureHeading as="h2" display="flex" hidden variant="heading30">
          Hidden control
        </DisclosureHeading>
        <DisclosureContent display="grid" hidden>
          Hidden panel
        </DisclosureContent>
      </Disclosure>
      <Disclosure variant="contained" visible>
        <DisclosureHeading as="h2" padding={{ md: "space0" }} variant="heading30">
          Visible control
        </DisclosureHeading>
        <DisclosureContent padding={{ md: "space0" }}>Visible panel</DisclosureContent>
      </Disclosure>
    </div>,
  );

  for (const part of group.querySelectorAll("[hidden]")) {
    expect(part).not.toBeVisible();
  }

  await page.viewport(375, 600);
  const button = page.getByRole("button").element();
  const panel = page.getByText("Visible panel").element();
  expect(computed(button, "padding")).toBe(resolve("padding", lightTheme.spacings.space30));
  expect(computed(panel, "padding")).toBe(resolve("padding", lightTheme.spacings.space50));
  await page.viewport(1024, 600);
  expect(computed(button, "padding")).toBe("0px");
  expect(computed(panel, "padding")).toBe("0px");
});

test("the trigger follows the hook's panel ID and never submits its form", async () => {
  const submit = vi.fn();

  function Form() {
    const state = useDisclosureState({ baseId: "first" });

    return (
      <form
        onSubmit={(event) => {
          event.preventDefault();
          submit();
        }}
      >
        <Disclosure state={state}>
          <DisclosureHeading as="h2" variant="heading30">
            Form details
          </DisclosureHeading>
          <DisclosureContent>More options</DisclosureContent>
        </Disclosure>
        <Button onPress={() => state.setBaseId("second")}>Change ID</Button>
      </form>
    );
  }

  const form = render(<Form />);
  const trigger = page.getByRole("button", { name: "Form details" });
  expect(trigger.element()).toHaveAttribute("type", "button");
  await trigger.click();
  const panel = page.getByText("More options").element();
  expect(panel).toHaveAttribute("id", "first");
  expect(trigger.element()).toHaveAttribute("aria-controls", "first");
  await page.getByRole("button", { name: "Change ID" }).click();
  expect(form.querySelector("#first")).toBeNull();
  expect(panel).toHaveAttribute("id", "second");
  expect(trigger.element()).toHaveAttribute("aria-controls", "second");
  await trigger.click();
  await userEvent.keyboard("{Enter}[Space]");
  expect(submit).not.toHaveBeenCalled();
});

test("inline heading text keeps spaces around emphasis and starts a new line at a break", () => {
  render(
    <Disclosure>
      <DisclosureHeading as="h2" variant="heading30">
        <span>Open</span> <strong>account</strong> <span>details</span>
        <br />
        <span>Review settings</span>
      </DisclosureHeading>
      <DisclosureContent>Settings</DisclosureContent>
    </Disclosure>,
  );

  const button = page.getByRole("button");

  const bounds = (text: string) =>
    button.getByText(text, { exact: true }).element().getBoundingClientRect();

  const first = bounds("Open");
  const emphasis = bounds("account");
  const last = bounds("details");
  const next = bounds("Review settings");

  expect(emphasis.left).toBeGreaterThan(first.right);
  expect(last.left).toBeGreaterThan(emphasis.right);
  expect(last.top).toBe(first.top);
  expect(next.top).toBeGreaterThan(first.top);
  expect(next.left).toBe(first.left);
});

test.each(["until-found", "Until-Found", "UNTIL-FOUND"] as const)(
  "expanded content preserves hidden=%s for browser search",
  async (hidden) => {
    // SAFETY: Exercise mixed-case values from JavaScript outside the TypeScript API.
    const keyword = hidden as "until-found";

    const panel = render(
      <Disclosure animated={false} visible>
        <DisclosureHeading as="h2" variant="heading30">
          Find
        </DisclosureHeading>
        <DisclosureContent data-target hidden={keyword} style={{ display: "grid" }}>
          Search result
        </DisclosureContent>
      </Disclosure>,
    );

    const trigger = page.getByRole("button");
    expect(panel).toHaveAttribute("hidden", hidden);
    expect(computed(panel, "display")).toBe("grid");
    expect(computed(panel, "content-visibility")).toBe("hidden");
    await trigger.click();
    expect(panel).toHaveAttribute("inert");
    expect(computed(panel, "display")).toBe("none");
    await trigger.click();
    expect(panel).not.toHaveAttribute("inert");
    expect(panel).toHaveAttribute("hidden", hidden);
    expect(computed(panel, "display")).toBe("grid");
  },
);

test.each([false, 10_000])(
  "shared controls follow external visibility with animated=%s",
  async (animated) => {
    render(<Controlled animated={animated} />);
    const heading = page.getByRole("button", { name: "Options" });
    const external = page.getByRole("button", { name: "External" });
    const panel = document.getElementById("controlled");

    if (!panel) {
      throw new Error("Missing controlled panel");
    }

    for (const [trigger, open] of [
      [external, true],
      [heading, false],
    ] as const) {
      await trigger.click();
      expect(heading.element()).toHaveAttribute("aria-expanded", String(open));
      expect(external.element()).toHaveAttribute("aria-expanded", String(open));
      const fades = panel.getAnimations();
      expect(fades).toHaveLength(animated ? 1 : 0);

      for (const fade of fades) {
        expect(panel.hidden).toBe(false);
        expect(fade.effect?.getTiming().duration).toBe(animated);
        fade.finish();
      }

      await expect.poll(() => panel.hidden).toBe(!open);
    }
  },
);

function Searchable({
  animated = false,
  controlled = false,
}: {
  animated?: boolean | number;
  controlled?: boolean;
}) {
  const [visible, setVisible] = useState(true);
  const state = useDisclosureState({ animated, visible: true });
  const [count, setCount] = useState(0);

  return (
    <>
      <Button onPress={() => setCount(count + 1)}>Render {count}</Button>
      <Button onPress={state.stopAnimation}>Stop</Button>
      <Disclosure
        state={
          controlled ? { ...state, toggle: () => setVisible((value) => !value), visible } : state
        }
      >
        <DisclosureHeading as="h2" variant="heading30">
          Search
        </DisclosureHeading>
        <DisclosureContent
          data-target
          hidden="until-found"
          ref={(node) => {
            if (node) {
              node.dataset.count = String(count);
            }
          }}
        >
          Result
        </DisclosureContent>
      </Disclosure>
    </>
  );
}

test("a browser reveal survives a new callback ref until the section closes", async () => {
  const panel = render(<Searchable />);
  panel.removeAttribute("hidden");
  await page.getByRole("button", { name: "Render 0" }).click();
  expect(panel).toHaveAttribute("data-count", "1");
  expect(panel).not.toHaveAttribute("hidden");
  const heading = page.getByRole("button", { name: "Search" });
  await heading.click();
  expect(panel).not.toBeVisible();
  await heading.click();
  expect(panel).toHaveAttribute("hidden", "until-found");
});

test("the hook reports and stops controlled fades in both directions", async () => {
  render(<Controlled animated={10_000} open />);
  const panel = document.getElementById("controlled");

  if (!panel) {
    throw new Error("Missing panel");
  }

  const heading = page.getByRole("button", { name: "Options" });
  const status = page.getByRole("status");
  const stop = page.getByRole("button", { name: "Stop" });
  expect(status.element()).toHaveTextContent("Ready");

  for (const open of [false, true, false]) {
    await heading.click();
    expect(status.element()).toHaveTextContent("Changing");
    expect(panel.getAnimations()).toHaveLength(1);
    await stop.click();
    expect(status.element()).toHaveTextContent("Ready");
    expect(panel.getAnimations()).toHaveLength(0);
    expect(panel.hidden).toBe(!open);
  }
});

test("reduced motion skips the panel fade and leaves the hook at rest", async () => {
  try {
    await cdp().send("Emulation.setEmulatedMedia", {
      features: [{ name: "prefers-reduced-motion", value: "reduce" }],
    });
    render(<Controlled animated={10_000} open />);
    await page.getByRole("button", { name: "Options" }).click();
    expect(document.getElementById("controlled")).toHaveAttribute("hidden");
    expect(page.getByRole("status").element()).toHaveTextContent("Ready");
  } finally {
    await cdp().send("Emulation.setEmulatedMedia", { features: [] });
  }
});

test.each(["finish", "stop"])(
  "a revealed panel remains inert and rendered until fade %s",
  async (end) => {
    const panel = render(<Searchable animated={10_000} controlled={end === "stop"} />);
    const heading = page.getByRole("button", { name: "Search" });
    panel.removeAttribute("hidden");
    await page.getByRole("button", { name: "Render 0" }).click();
    await heading.click();
    const [fade] = panel.getAnimations();

    if (!fade) {
      throw new Error("Missing closing fade");
    }

    fade.pause();
    fade.currentTime = 5000;
    expect(computed(panel, "opacity")).toBe("0.5");
    expect(panel).toHaveAttribute("inert");
    expect(panel).not.toHaveAttribute("hidden");
    expect(panel.getBoundingClientRect().height).toBeGreaterThan(0);

    if (end === "finish") {
      fade.finish();
    } else {
      await page.getByRole("button", { name: "Stop" }).click();
    }

    await expect.poll(() => computed(panel, "display")).toBe("none");
    expect(panel).toHaveAttribute("hidden", "");
    await heading.click();
    expect(panel).toHaveAttribute("hidden", "until-found");
    await heading.click();
    expect(panel).toHaveAttribute("hidden");
    expect(computed(panel, "content-visibility")).toBe("hidden");
  },
);
