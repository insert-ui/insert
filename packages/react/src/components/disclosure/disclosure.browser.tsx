import { createRef, useState } from "react";
import { DisclosureGroup } from "react-aria-components/DisclosureGroup";
import { expect, test, vi } from "vitest";
import { cdp, page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { darkTheme, lightTheme } from "../../tokens/index.ts";
import { Button } from "../button/index.ts";
import { Disclosure, DisclosureHeading, DisclosurePanel } from "./index.ts";

test("heading navigation, keyboard, refs and hidden content with display styles", async () => {
  const root = createRef<HTMLDivElement>();
  const trigger = createRef<HTMLButtonElement>();
  const panel = createRef<HTMLDivElement>();
  const click = vi.fn();
  render(
    <Disclosure padding="space30" ref={root}>
      <DisclosureHeading
        aria-describedby="hint"
        as="h3"
        onClick={click}
        ref={trigger}
        variant="heading20"
      >
        Notes
      </DisclosureHeading>
      <DisclosurePanel display="flex" ref={panel} style={{ display: "grid" }}>
        <Button>Save</Button>
      </DisclosurePanel>
      <span id="hint">Project notes</span>
    </Disclosure>,
  );
  expect(root.current).toHaveAttribute("data-paste-element", "DISCLOSURE");
  expect(page.getByRole("heading", { level: 3, name: "Notes" }).element()).toContainElement(
    trigger.current,
  );
  expect(trigger.current).toHaveAccessibleDescription("Project notes");
  expect(trigger.current).toHaveAttribute("aria-controls", panel.current?.id);

  expect(panel.current).toHaveAttribute("hidden", "until-found");
  await userEvent.tab();
  expect(trigger.current).toHaveFocus();
  await userEvent.keyboard("{Enter}");
  expect(click).toHaveBeenCalledTimes(1);
  expect(trigger.current).toHaveAttribute("aria-expanded", "true");
  await expect.element(page.getByRole("button", { name: "Save" })).toBeVisible();
  expect(panel.current).toHaveStyle({ display: "grid" });
  await userEvent.keyboard("[Space]");
  await expect.poll(() => panel.current?.getAttribute("hidden")).toBe("until-found");
  expect(trigger.current).toHaveFocus();
  await page.getByRole("button", { name: "Notes" }).click();
  expect(click).toHaveBeenCalledTimes(3);
});

function Controlled() {
  const [visible, setVisible] = useState(false);

  function toggle() {
    setVisible((value) => !value);
  }

  return (
    <>
      <Disclosure isExpanded={visible} onExpandedChange={setVisible}>
        <DisclosureHeading as="h2" variant="heading30">
          Options
        </DisclosureHeading>
        <DisclosurePanel display="flex">
          <Button onPress={toggle}>Close</Button>
        </DisclosurePanel>
      </Disclosure>
      <Button aria-expanded={visible} onPress={toggle}>
        External
      </Button>
    </>
  );
}

test("external state wins, nested actions work and focus only moves out of a closing panel", async () => {
  render(<Controlled />);
  const trigger = page.getByRole("button", { name: "Options" });
  const external = page.getByRole("button", { name: "External" });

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

test.each([
  ["light", lightTheme],
  ["dark", darkTheme],
] as const)("contained surface, interaction and overrides in %s", async (name, theme) => {
  const group = render(
    <Disclosure data-panda-theme={name} defaultExpanded variant="contained">
      <DisclosureHeading as="h2" className="trigger" padding="space0" variant="heading40">
        Details
      </DisclosureHeading>
      <DisclosurePanel display="flex" element="PANEL" padding="space0">
        Information
      </DisclosurePanel>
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
  await expect.poll(() => panel.getAttribute("hidden")).toBe("until-found");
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
      <DisclosurePanel>Content</DisclosurePanel>
    </Disclosure>,
  );

  const button = page.getByRole("button").element();
  expect(computed(button, "font-size")).toBe(
    computed(page.getByRole("heading").element(), "font-size"),
  );
  expect(root.querySelector("svg")?.getBoundingClientRect().width).toBe(width);
  expect(computed(button, "border-width")).toBe("0px");
});

test("hidden parts stay hidden and responsive overrides keep the base styles", async () => {
  const group = render(
    <div>
      <Disclosure display="grid" hidden>
        <DisclosureHeading as="h2" variant="heading30">
          Hidden section
        </DisclosureHeading>
        <DisclosurePanel>Hidden text</DisclosurePanel>
      </Disclosure>
      <Disclosure defaultExpanded>
        <DisclosureHeading as="h2" display="flex" hidden variant="heading30">
          Hidden control
        </DisclosureHeading>
        <DisclosurePanel display="grid" hidden>
          Hidden panel
        </DisclosurePanel>
      </Disclosure>
      <Disclosure defaultExpanded variant="contained">
        <DisclosureHeading as="h2" padding={{ md: "space0" }} variant="heading30">
          Visible control
        </DisclosureHeading>
        <DisclosurePanel padding={{ md: "space0" }}>Visible panel</DisclosurePanel>
      </Disclosure>
    </div>,
  );

  for (const part of group.querySelectorAll('[hidden=""],[data-hidden]')) {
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

test("inline heading text keeps spaces around emphasis and starts a new line at a break", () => {
  render(
    <Disclosure>
      <DisclosureHeading as="h2" variant="heading30">
        <span>Open</span> <strong>account</strong> <span>details</span>
        <br />
        <span>Review settings</span>
      </DisclosureHeading>
      <DisclosurePanel>Settings</DisclosurePanel>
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

test("the trigger requests a controlled change once without submitting its form", async () => {
  const change = vi.fn();
  const press = vi.fn();
  const submit = vi.fn();
  render(
    <form
      onSubmit={(event) => {
        event.preventDefault();
        submit();
      }}
    >
      <Disclosure isExpanded={false} onExpandedChange={change}>
        <DisclosureHeading as="h4" onPress={press} slot="trigger" variant="heading40">
          Détails
        </DisclosureHeading>
        <DisclosurePanel>Adresse</DisclosurePanel>
      </Disclosure>
    </form>,
  );
  const trigger = page.getByRole("button", { name: "Détails" });
  await trigger.click();
  expect(change).toHaveBeenCalledExactlyOnceWith(true);
  expect(press).toHaveBeenCalledOnce();
  expect(submit).not.toHaveBeenCalled();
  expect(trigger.element()).toHaveAttribute("aria-expanded", "false");
});

test("a disabled disclosure skips the trigger and keeps open content usable", async () => {
  const change = vi.fn();
  render(
    <Disclosure defaultExpanded isDisabled onExpandedChange={change}>
      <DisclosureHeading as="h2" variant="heading20">
        Notes
      </DisclosureHeading>
      <DisclosurePanel>
        <Button>Save</Button>
      </DisclosurePanel>
    </Disclosure>,
  );
  const trigger = page.getByRole("button", { name: "Notes" });
  expect(trigger.element()).toBeDisabled();
  await userEvent.tab();
  await expect.element(page.getByRole("button", { name: "Save" })).toHaveFocus();
  expect(change).not.toHaveBeenCalled();
});

test("a browser match opens the panel and nested triggers update only their own section", async () => {
  const change = vi.fn();

  const root = render(
    <Disclosure
      className={({ isExpanded }) => (isExpanded ? "open" : "closed")}
      onExpandedChange={change}
      style={({ isExpanded }) => ({ marginTop: isExpanded ? 8 : 0 })}
    >
      {({ isExpanded }) => (
        <>
          <DisclosureHeading
            as="h2"
            className={({ isDisabled }) => (isDisabled ? "disabled" : "active")}
            variant="heading20"
          >
            {({ isPending }) => (isPending ? "En attente" : isExpanded ? "Fermer" : "Ouvrir")}
          </DisclosureHeading>
          <DisclosurePanel
            className={({ isFocusVisibleWithin }) => (isFocusVisibleWithin ? "focused" : "panel")}
            role="region"
          >
            <Disclosure>
              <DisclosureHeading as="h3" variant="heading30">
                Adresse
              </DisclosureHeading>
              <DisclosurePanel>Paris</DisclosurePanel>
            </Disclosure>
          </DisclosurePanel>
        </>
      )}
    </Disclosure>,
  );

  const panel = root.querySelector('[role="region"]');
  expect(panel).toHaveAttribute("hidden", "until-found");
  expect(panel?.getBoundingClientRect().height).toBe(0);
  panel?.dispatchEvent(new Event("beforematch"));
  await expect.element(page.getByRole("button", { name: "Fermer" })).toHaveClass("active");
  expect(root).toHaveClass("open");
  expect(root).toHaveStyle({ marginTop: "8px" });
  expect(panel).toHaveClass("panel");
  await page.getByRole("button", { name: "Adresse" }).click();
  await expect.element(page.getByText("Paris")).toBeVisible();
  expect(change).toHaveBeenCalledExactlyOnceWith(true);
});

test("the panel stays rendered until its closing transition finishes", async () => {
  const root = render(
    <Disclosure defaultExpanded>
      <DisclosureHeading as="h2" variant="heading20">
        Notes
      </DisclosureHeading>
      <DisclosurePanel style={{ transition: "opacity 10s" }}>Details</DisclosurePanel>
    </Disclosure>,
  );

  const panel = root.querySelector('[role="group"]');
  await page.getByRole("button").click();

  const fade = panel?.getAnimations()[0];
  expect(fade).toBeDefined();
  expect(panel).not.toHaveAttribute("hidden");
  fade?.finish();
  await expect.poll(() => panel?.getAttribute("hidden")).toBe("until-found");
});

test("reduced motion skips the panel fade", async () => {
  try {
    await cdp().send("Emulation.setEmulatedMedia", {
      features: [{ name: "prefers-reduced-motion", value: "reduce" }],
    });

    const root = render(
      <Disclosure defaultExpanded>
        <DisclosureHeading as="h2" variant="heading20">
          Notes
        </DisclosureHeading>
        <DisclosurePanel>Details</DisclosurePanel>
      </Disclosure>,
    );

    await page.getByRole("button").click();
    expect(root.querySelector('[role="group"]')).toHaveAttribute("hidden", "until-found");
  } finally {
    await cdp().send("Emulation.setEmulatedMedia", { features: [] });
  }
});

test("React Aria groups select styled disclosures by numeric key", async () => {
  const select = vi.fn();
  render(
    <DisclosureGroup defaultExpandedKeys={[1]} onExpandedChange={select}>
      {[1, 2].map((id) => (
        <Disclosure id={id} key={id}>
          <DisclosureHeading as="h2" variant="heading20">
            Section {id}
          </DisclosureHeading>
          <DisclosurePanel>Content {id}</DisclosurePanel>
        </Disclosure>
      ))}
    </DisclosureGroup>,
  );
  const first = page.getByRole("button", { name: "Section 1" });
  const second = page.getByRole("button", { name: "Section 2" });
  expect(first.element()).toHaveAttribute("aria-expanded", "true");
  await second.click();
  expect(select).toHaveBeenCalledExactlyOnceWith(new Set([2]));
  expect(first.element()).toHaveAttribute("aria-expanded", "false");
  expect(second.element()).toHaveAttribute("aria-expanded", "true");
});

test("a late closing animation cannot hide a reopened panel", async () => {
  const root = render(
    <Disclosure defaultExpanded>
      <DisclosureHeading as="h2" variant="heading20">
        Notes
      </DisclosureHeading>
      <DisclosurePanel transition="none">
        <Button>Save</Button>
      </DisclosurePanel>
    </Disclosure>,
  );

  const trigger = page.getByRole("button", { name: "Notes" });
  const panel = root.querySelector('[role="group"]');
  const animation = panel?.animate({ transform: ["translateX(1px)", "translateX(0)"] }, 10_000);
  await trigger.click();
  await trigger.click();
  expect(animation).toBeDefined();
  animation?.finish();
  await animation?.finished;
  await new Promise(requestAnimationFrame);
  expect(trigger.element()).toHaveAttribute("aria-expanded", "true");
  expect(panel).not.toHaveAttribute("hidden");
  await expect.element(page.getByRole("button", { name: "Save" })).toBeVisible();
  await userEvent.tab();
  await expect.element(page.getByRole("button", { name: "Save" })).toHaveFocus();
  await trigger.click();
  await expect.poll(() => panel?.getAttribute("hidden")).toBe("until-found");
  panel?.dispatchEvent(new Event("beforematch"));
  await expect.element(page.getByRole("button", { name: "Save" })).toBeVisible();
});
