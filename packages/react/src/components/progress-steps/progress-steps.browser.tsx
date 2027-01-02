import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { cdp, page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { lightTheme } from "../../tokens/index.ts";
import {
  ProgressStepComplete,
  ProgressStepContent,
  ProgressStepCurrent,
  ProgressStepError,
  ProgressStepIncomplete,
  ProgressStepSeparator,
  ProgressSteps,
} from "./index.ts";

test("the list keeps reading order, translated status and native keyboard actions", async () => {
  const button = createRef<HTMLButtonElement>();
  const link = createRef<HTMLAnchorElement>();
  const list = createRef<HTMLDivElement>();
  const click = vi.fn();
  render(
    <ProgressSteps aria-label="Registration" ref={list}>
      <ProgressStepComplete as="a" href="#previous" i18nCompleteLabel="Done" ref={link}>
        Previous step
      </ProgressStepComplete>
      <ProgressStepSeparator />
      <ProgressStepError as="button" i18nErrorLabel="Invalid" onClick={click} ref={button}>
        Email
      </ProgressStepError>
      <ProgressStepCurrent i18nCurrentLabel="Now">Profile</ProgressStepCurrent>
      <ProgressStepIncomplete as="button" disabled i18nIncompleteLabel="Pending" onClick={click}>
        Invite
      </ProgressStepIncomplete>
      <ProgressStepIncomplete as="a" href="#next">
        Next step
      </ProgressStepIncomplete>
    </ProgressSteps>,
  );
  expect(page.getByRole("list", { name: "Registration" }).element()).toBe(list.current);
  expect(
    page
      .getByRole("listitem")
      .elements()
      .map((item) => item.lastElementChild?.lastElementChild?.textContent),
  ).toEqual(["Previous step", "Email", "Profile", "Invite", "Next step"]);
  expect(page.getByRole("link", { name: "Done Previous step" }).element()).toBe(link.current);
  expect(link.current?.getAttribute("href")).toBe("#previous");
  expect(page.getByRole("button", { name: "Invalid Email" }).element()).toBe(button.current);
  expect(button.current?.type).toBe("button");
  expect(list.current?.querySelector('[aria-current="step"]')?.textContent).toContain("Profile");
  await expect.element(page.getByRole("img", { name: "Now" })).toBeVisible();
  await expect.element(page.getByRole("button", { name: "Pending Invite" })).toBeDisabled();
  await userEvent.tab();
  expect(document.activeElement).toBe(link.current);
  await userEvent.tab();
  expect(document.activeElement).toBe(button.current);
  expect(computed(document.activeElement!, "box-shadow")).not.toBe("none");
  await userEvent.keyboard("{Enter} ");
  expect(click).toHaveBeenCalledTimes(2);
  await userEvent.tab();
  await expect.element(page.getByRole("link", { name: "Incomplete Next step" })).toHaveFocus();
});

test("labels wrap in right-to-left order and lines stop at the last visible item", () => {
  const list = render(
    <ProgressSteps dir="rtl" style={{ width: 320 }}>
      <ProgressStepComplete>One</ProgressStepComplete>
      <ProgressStepCurrent>Two</ProgressStepCurrent>
      <ProgressStepIncomplete>
        LongUnbrokenAccountRegistrationNameThatMustWrap
      </ProgressStepIncomplete>
      <ProgressStepError display="flex" hidden>
        Hidden
      </ProgressStepError>
    </ProgressSteps>,
  );

  const [first, second, last] = page.getByRole("listitem").elements();
  expect(first!.getBoundingClientRect().left).toBeGreaterThan(second!.getBoundingClientRect().left);
  expect(last!.getBoundingClientRect().top).toBeGreaterThan(first!.getBoundingClientRect().top);
  expect(list.scrollWidth).toBeLessThanOrEqual(list.clientWidth);
  expect(getComputedStyle(first!, "::after").borderBottomWidth).toBe("2px");
  expect(getComputedStyle(first!, "::after").marginTop).toBe("10px");
  expect(getComputedStyle(last!, "::after").content).toBe("none");
  expect(computed(list.lastElementChild!, "display")).toBe("none");
});

test("vertical lines span the content and stop at the last icon", () => {
  const content = createRef<HTMLDivElement>();

  const list = render(
    <ProgressSteps orientation="vertical">
      <ProgressStepComplete>
        Connected<ProgressStepContent ref={content}>Account name</ProgressStepContent>
      </ProgressStepComplete>
      <ProgressStepCurrent>
        Define model<ProgressStepContent paddingY="space0">Model name</ProgressStepContent>
      </ProgressStepCurrent>
    </ProgressSteps>,
  );

  expect(computed(list, "flex-direction")).toBe("column");

  const [first, last] = page
    .getByRole("img")
    .elements()
    .map((img) => img.parentElement!.parentElement!);

  expect(getComputedStyle(first!, "::after").borderInlineStartWidth).toBe("2px");
  expect(getComputedStyle(last!, "::after").content).toBe("none");
  expect(computed(content.current!, "padding-top")).toBe("12px");
  expect(computed(page.getByText("Model name").element(), "padding-bottom")).toBe("0px");
});

test("hidden takes precedence over display on the list, steps and content", () => {
  render(
    <>
      <ProgressSteps display="grid" hidden />
      <ProgressSteps>
        <ProgressStepComplete display="flex" hidden>
          Done
        </ProgressStepComplete>
        <ProgressStepCurrent>
          Now
          <ProgressStepContent display="block" hidden>
            Details
          </ProgressStepContent>
        </ProgressStepCurrent>
      </ProgressSteps>
    </>,
  );

  const hidden = document.querySelectorAll("[hidden]");

  expect(hidden.length).toBeGreaterThan(0);

  for (const item of hidden) {
    expect(computed(item, "display")).toBe("none");
    item.setAttribute("hidden", "Until-Found");
    expect(computed(item, "display")).not.toBe("none");
    expect(computed(item, "content-visibility")).toBe("hidden");
  }
});

test("status colors, button states and consumer styles reach the step", async () => {
  const list = render(
    <ProgressSteps className="registration" element="TASK" gap="space50">
      <ProgressStepComplete as="a" href="#start">
        Start
      </ProgressStepComplete>
      <ProgressStepCurrent as="button" onClick={vi.fn()}>
        Profile
      </ProgressStepCurrent>
      <ProgressStepError as="a" href="#email">
        Email
      </ProgressStepError>
      <ProgressStepIncomplete as="button" disabled onClick={vi.fn()}>
        Invite
      </ProgressStepIncomplete>
      <ProgressStepIncomplete
        _hover={{ color: "colorTextError" }}
        as="button"
        color="colorText"
        onClick={vi.fn()}
        style={{ opacity: 0.8 }}
      >
        Send
      </ProgressStepIncomplete>
    </ProgressSteps>,
  );

  expect(list.classList.contains("registration")).toBe(true);
  expect(list.getAttribute("data-paste-element")).toBe("TASK");
  expect(computed(list, "gap")).toBe("16px");
  const colors = lightTheme.textColors;

  const steps = page
    .getByRole("listitem")
    .elements()
    .map((item) => item.firstElementChild!);

  expect(steps.map((step) => computed(step, "color"))).toEqual(
    [
      colors.colorTextWeak,
      colors.colorTextPrimary,
      colors.colorTextError,
      colors.colorTextWeaker,
      colors.colorText,
    ].map((color) => resolve("color", color)),
  );
  expect(computed(steps[4]!, "opacity")).toBe("0.8");

  for (const [i, color] of [
    colors.colorTextPrimary,
    colors.colorTextPrimaryStrongest,
    colors.colorTextErrorStrongest,
    colors.colorTextWeaker,
    colors.colorTextError,
  ].entries()) {
    await userEvent.hover(steps[i]!);
    expect(computed(steps[i]!, "color")).toBe(resolve("color", color));
  }
});

test("responsive styles and custom names reach the chosen elements", async () => {
  const current = createRef<HTMLDivElement>();

  render(
    <ProgressSteps>
      <ProgressStepCurrent
        aria-current="page"
        element="REVIEW"
        padding={["space20", "space50"]}
        ref={current}
      >
        Review
      </ProgressStepCurrent>
    </ProgressSteps>,
  );

  expect(current.current?.getAttribute("aria-current")).toBe("step");
  expect(current.current?.getAttribute("data-paste-element")).toBe("REVIEW");
  await page.viewport(390, 500);
  expect(computed(current.current!, "padding-top")).toBe("4px");
  await page.viewport(640, 500);
  expect(computed(current.current!, "padding-top")).toBe("16px");
});

test("partial state and breakpoint styles retain base layout and keyboard focus", async () => {
  await page.viewport(320, 600);
  render(
    <ProgressSteps>
      <ProgressStepCurrent
        _focus={{ backgroundColor: "colorBackgroundBody" }}
        as="button"
        display={{ md: "inline-flex" }}
        onClick={vi.fn()}
      >
        Review
      </ProgressStepCurrent>
    </ProgressSteps>,
  );

  const step = page.getByRole("button").element();

  expect(computed(step, "display")).toBe("flex");
  await userEvent.tab();
  expect(computed(step, "box-shadow")).not.toBe("none");
  expect(computed(step, "background-color")).toBe(
    resolve("color", lightTheme.backgroundColors.colorBackgroundBody),
  );
  await page.viewport(1100, 600);
  expect(computed(step, "display")).toBe("inline-flex");
});

test.each(["ltr", "rtl"])("only connect steps on the same row in %s", async (dir) => {
  await page.viewport(320, 600);

  const list = render(
    <ProgressSteps dir={dir}>
      <ProgressStepComplete>One</ProgressStepComplete>
      <ProgressStepError display="none">Skipped</ProgressStepError>
      <ProgressStepCurrent>Two</ProgressStepCurrent>
      <ProgressStepIncomplete>
        LongUnbrokenAccountRegistrationNameThatMustWrap
      </ProgressStepIncomplete>
    </ProgressSteps>,
  );

  const [first, skipped, second, last] = Array.from(list.children);

  expect(skipped!.getClientRects()).toHaveLength(0);
  expect(second!.getBoundingClientRect().top).toBeLessThan(last!.getBoundingClientRect().top);
  expect(getComputedStyle(first!, "::after").visibility).toBe("visible");
  expect(getComputedStyle(second!, "::after").visibility).toBe("hidden");
  await page.viewport(1100, 600);
  await expect.poll(() => getComputedStyle(second!, "::after").visibility).toBe("visible");
  expect(getComputedStyle(last!, "::after").content).toBe("none");
});

test.each(["horizontal", "vertical"] as const)(
  "responsive hiding removes the %s item and its gap",
  async (orientation) => {
    await page.viewport(320, 600);

    const list = render(
      <ProgressSteps orientation={orientation}>
        <ProgressStepComplete>One</ProgressStepComplete>
        <ProgressStepCurrent display={{ base: "none", md: "flex" }}>Two</ProgressStepCurrent>
        <ProgressStepIncomplete>Three</ProgressStepIncomplete>
      </ProgressSteps>,
    );

    const middle = list.children[1]!;

    expect(middle.getClientRects()).toHaveLength(0);
    await page.viewport(1100, 600);
    await expect.poll(() => middle.getClientRects().length).toBe(1);
    await page.viewport(320, 600);
    await expect.poll(() => middle.getClientRects().length).toBe(0);
  },
);

test("content keeps its defaults below a responsive override and accepts scalar styles", async () => {
  render(
    <ProgressSteps orientation="vertical">
      <ProgressStepError>
        Connection failed
        <ProgressStepContent color={{ md: "colorTextWeak" }} paddingY={{ md: "space60" }}>
          Check the account
        </ProgressStepContent>
        <ProgressStepContent color="colorTextPrimary" paddingY="space20">
          Retry
        </ProgressStepContent>
      </ProgressStepError>
    </ProgressSteps>,
  );

  const responsive = page.getByText("Check the account").element();
  const scalar = page.getByText("Retry").element();
  const colors = lightTheme.textColors;

  for (const width of [320, 1100]) {
    await page.viewport(width, 600);
    const padding = width === 320 ? "12px" : "20px";
    const color = width === 320 ? colors.colorText : colors.colorTextWeak;

    expect(computed(responsive, "color")).toBe(resolve("color", color));
    expect(computed(responsive, "padding-top")).toBe(padding);
    expect(computed(responsive, "padding-bottom")).toBe(padding);
    expect(computed(scalar, "color")).toBe(resolve("color", colors.colorTextPrimary));
    expect(computed(scalar, "padding-top")).toBe("4px");
    expect(computed(scalar, "padding-bottom")).toBe("4px");
  }
});

test.each(["flex-start", "center", "flex-end", "stretch"] as const)(
  "unequal label heights keep both connectors with %s alignment",
  async (alignItems) => {
    await page.viewport(1440, 600);

    const list = render(
      <ProgressSteps alignItems={alignItems}>
        <ProgressStepComplete>Sign up</ProgressStepComplete>
        <ProgressStepError>
          Validate
          <br />
          email
        </ProgressStepError>
        <ProgressStepCurrent>Complete profile</ProgressStepCurrent>
      </ProgressSteps>,
    );

    const [first, middle, last] = Array.from(list.children);

    if (alignItems === "center" || alignItems === "flex-end") {
      expect(middle!.getBoundingClientRect().top).toBeLessThan(first!.getBoundingClientRect().top);
      expect(middle!.getBoundingClientRect().top).toBeLessThan(last!.getBoundingClientRect().top);
    }

    const { documents, strings } = await cdp().send("DOMSnapshot.captureSnapshot", {
      computedStyles: [],
    });

    const lines = documents.flatMap(({ layout, nodes }) =>
      layout.bounds.filter((bounds, index) => {
        const node = layout.nodeIndex[index]!;
        const parent = nodes.parentIndex?.[node];

        return (
          bounds[2]! > 0 &&
          nodes.nodeName?.[node] === strings.indexOf("::after") &&
          parent !== undefined &&
          nodes.attributes?.[parent]?.includes(strings.indexOf("listitem"))
        );
      }),
    );

    expect(lines).toHaveLength(2);

    const icons = Array.from(list.querySelectorAll("svg"), (icon) => {
      const { height, top } = icon.getBoundingClientRect();

      return top + height / 2;
    });

    if (alignItems === "stretch") {
      expect(icons).toEqual([icons[0], icons[0], icons[0]]);
    }

    for (const [index, item] of [first, middle].entries()) {
      const line = getComputedStyle(item!, "::after");
      const [, top, , height] = lines[index]!;
      const paintedTop = top! + height! - Number.parseFloat(line.borderBottomWidth);

      expect(paintedTop).toBe(icons[0]);
      expect(line.borderBottomWidth).toBe("2px");
      expect(line.visibility).toBe("visible");
    }
  },
);

test("without ResizeObserver the initial layout and button actions still work", async () => {
  const click = vi.fn();

  vi.stubGlobal("ResizeObserver", undefined);

  try {
    const list = render(
      <ProgressSteps>
        <ProgressStepComplete as="button" onClick={click}>
          Sign up
        </ProgressStepComplete>
        <ProgressStepError display="none">Validate email</ProgressStepError>
        <ProgressStepCurrent>Complete profile</ProgressStepCurrent>
      </ProgressSteps>,
    );

    expect(list.children[1]!.getClientRects()).toHaveLength(0);
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    expect(click).toHaveBeenCalledOnce();
  } finally {
    vi.unstubAllGlobals();
  }
});
