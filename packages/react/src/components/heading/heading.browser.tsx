import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { darkTheme, lightTheme } from "../../tokens/index.ts";
import { Heading } from "./index.ts";

const variants = [
  ["heading10", "fontSize90", "lineHeight90", "space70"],
  ["heading20", "fontSize70", "lineHeight70", "space60"],
  ["heading30", "fontSize60", "lineHeight60", "space50"],
  ["heading40", "fontSize40", "lineHeight40", "space30"],
  ["heading50", "fontSize30", "lineHeight30", "space30"],
  ["heading60", "fontSize20", "lineHeight20", "space30"],
] as const;

test.each([
  ["light", lightTheme, lightTheme.textColors.colorText],
  ["dark", darkTheme, darkTheme.textColors.colorText],
  ["brand", lightTheme, "rgb(1 2 3)"],
] as const)("each variant keeps its typography and spacing in %s", (name, theme, color) => {
  const group = render(
    <div data-panda-theme={name}>
      {variants.map(([variant]) => (
        <div key={variant}>
          <Heading as="h2" variant={variant}>
            {variant}
          </Heading>
          <Heading as="h2" marginBottom="space0" variant={variant}>
            {variant}
          </Heading>
        </div>
      ))}
    </div>,
  );

  for (const [index, [, size, height, space]] of variants.entries()) {
    const headings = group.querySelectorAll(`div:nth-child(${index + 1}) > h2`);
    expect(headings).toHaveLength(2);

    for (const [position, heading] of headings.entries()) {
      expect(computed(heading, "display")).toBe("block");
      expect(computed(heading, "color")).toBe(resolve("color", color));
      expect(computed(heading, "font-weight")).toBe(theme.fontWeights.fontWeightSemibold);
      expect(computed(heading, "font-size")).toBe(resolve("font-size", theme.fontSizes[size]));
      expect(computed(heading, "line-height")).toBe(
        resolve("line-height", theme.lineHeights[height]),
      );
      expect(Number.parseFloat(computed(heading, "letter-spacing"))).toBeCloseTo(
        -0.02 * Number.parseFloat(computed(heading, "font-size")),
      );
      expect(computed(heading, "margin-bottom")).toBe(
        position === 0 ? resolve("margin-bottom", theme.spacings[space]) : "0px",
      );
    }
  }
});

test("heading navigation follows document levels independently of visual size", async () => {
  render(
    <main>
      <Heading as="h1" variant="heading60">
        Account
      </Heading>
      <Heading as="h2" variant="heading10">
        Messages
      </Heading>
      <Heading as="h3" variant="heading20">
        Notifications
      </Heading>
      <Heading as="h4" variant="heading30">
        Email
      </Heading>
      <Heading as="h5" variant="heading40">
        Schedule
      </Heading>
      <Heading as="h6" variant="heading50">
        Weekends
      </Heading>
      <Heading as="header" variant="heading10">
        Summary
      </Heading>
      <Heading as="div" variant="heading10">
        Total
      </Heading>
      <Heading as="span" variant="heading10">
        Count
      </Heading>
      <Heading as="label" htmlFor="name" variant="heading10">
        Name
      </Heading>
      <input id="name" />
    </main>,
  );
  expect(page.getByRole("heading").elements()).toHaveLength(6);

  for (const [index, name] of [
    "Account",
    "Messages",
    "Notifications",
    "Email",
    "Schedule",
    "Weekends",
  ].entries()) {
    await expect.element(page.getByRole("heading", { level: index + 1, name })).toBeVisible();
  }

  await expect.element(page.getByRole("textbox", { name: "Name" })).toBeVisible();
});

test("the selected element receives refs, attributes, events and overrides", async () => {
  const ref = createRef<HTMLHeadingElement>();
  const onFocus = vi.fn();

  const heading = render(
    <Heading
      aria-label="Delivery status"
      as="h2"
      className="title"
      color="colorTextWeak"
      display="inline"
      fontWeight="fontWeightNormal"
      id="status"
      onFocus={onFocus}
      ref={ref}
      style={{ fontWeight: 700 }}
      tabIndex={-1}
      variant="heading10"
    >
      <i>Status</i>
    </Heading>,
  );

  expect(ref.current).toBe(heading);
  expect(heading.id).toBe("status");
  expect(heading.classList.contains("title")).toBe(true);
  expect(heading.querySelector("i")?.textContent).toBe("Status");
  expect(computed(heading, "display")).toBe("inline");
  expect(computed(heading, "font-weight")).toBe("700");
  expect(computed(heading, "color")).toBe(resolve("color", lightTheme.textColors.colorTextWeak));
  ref.current?.focus();
  await expect.element(page.getByRole("heading", { name: "Delivery status" })).toHaveFocus();
  expect(onFocus).toHaveBeenCalledOnce();
});

test("long translations wrap and responsive overrides keep the base variant", async () => {
  const heading = render(
    <Heading
      _hover={{ color: "colorTextWeak" }}
      as="h2"
      fontSize={{ md: "fontSize30" }}
      lang="de"
      marginBottom={{ md: "space0" }}
      maxWidth="size20"
      overflowWrap="anywhere"
      variant="heading10"
    >
      Benachrichtigungseinstellungen für internationale Nachrichten
    </Heading>,
  );

  await page.viewport(320, 600);
  expect(heading.scrollWidth).toBeLessThanOrEqual(heading.clientWidth);
  expect(heading.clientHeight).toBeGreaterThan(Number.parseFloat(computed(heading, "line-height")));
  expect(computed(heading, "font-size")).toBe("32px");
  expect(computed(heading, "margin-bottom")).toBe("24px");
  await page.viewport(1024, 600);
  expect(computed(heading, "font-size")).toBe("14px");
  expect(computed(heading, "margin-bottom")).toBe("0px");
  await userEvent.hover(page.getByRole("heading"));
  expect(computed(heading, "color")).toBe(resolve("color", lightTheme.textColors.colorTextWeak));
});
