import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { lightTheme } from "../../tokens/index.ts";
import { Box } from "../box/index.ts";
import { Separator } from "./index.ts";

test("horizontal rules span the section and leave spacing to the parent", () => {
  const rule = render(<Separator orientation="horizontal" />);
  expect(rule).toHaveRole("separator");
  expect(rule).toHaveAttribute("aria-orientation", "horizontal");
  expect(computed(rule, "margin")).toBe("0px");
  expect(computed(rule, "border-width")).toBe("0px 0px 1px");
  expect(computed(rule, "border-bottom-style")).toBe("solid");
  expect(computed(rule, "border-bottom-color")).toBe(
    resolve("border-bottom-color", lightTheme.borderColors.colorBorderWeaker),
  );
  expect(rule.getBoundingClientRect().width).toBe(rule.parentElement!.clientWidth);
});

test("a vertical rule spans the row and stays out of the tab order", async () => {
  const rule = render(
    <Box display="flex" gap="space40">
      <button type="button">First</button>
      <Separator data-target orientation="vertical" />
      <button type="button">Second</button>
    </Box>,
  );

  expect(rule).toHaveRole("separator");
  expect(rule).toHaveAttribute("aria-orientation", "vertical");
  expect(computed(rule, "border-width")).toBe("0px 0px 0px 1px");
  expect(rule.getBoundingClientRect().height).toBe(rule.parentElement!.clientHeight);

  const bounds = rule.getBoundingClientRect();
  const gap = Number.parseFloat(resolve("gap", lightTheme.spacings.space40));

  expect(bounds.left - rule.previousElementSibling!.getBoundingClientRect().right).toBe(gap);
  expect(rule.nextElementSibling!.getBoundingClientRect().left - bounds.right).toBe(gap);
  await userEvent.click(page.getByRole("button", { name: "First" }));
  await userEvent.tab();
  await expect.element(page.getByRole("button", { name: "Second" })).toHaveFocus();
});

test("the rule receives its ref, attributes, events and style overrides", async () => {
  const ref = createRef<HTMLHRElement>();
  const enter = vi.fn();

  const rule = render(
    <Separator
      _hover={{ borderStyle: "dashed" }}
      aria-label="History"
      borderBottomWidth="borderWidth40"
      className="history"
      marginY={["space20", "space60"]}
      onMouseEnter={enter}
      orientation="horizontal"
      ref={ref}
      style={{ borderBottomWidth: 5 }}
    />,
  );

  expect(ref.current).toBe(rule);
  expect(rule).toBeInstanceOf(HTMLHRElement);
  expect(rule).toHaveAccessibleName("History");
  expect(rule).toHaveClass("history");
  expect(computed(rule, "border-bottom-width")).toBe("5px");

  for (const [width, space] of [
    [399, lightTheme.spacings.space20],
    [400, lightTheme.spacings.space60],
  ] as const) {
    await page.viewport(width, 600);
    expect(computed(rule, "margin-top")).toBe(resolve("margin-top", space));
    expect(computed(rule, "margin-bottom")).toBe(resolve("margin-bottom", space));
  }

  await userEvent.hover(rule);
  expect(enter).toHaveBeenCalled();
  expect(computed(rule, "border-bottom-style")).toBe("dashed");
});

test("a vertical rule accepts responsive spacing and border overrides", async () => {
  const rule = render(
    <Box display="flex">
      <span>One</span>
      <Separator
        borderLeftWidth="borderWidth30"
        data-target
        marginX={["space20", "space60"]}
        orientation="vertical"
      />
      <span>Two</span>
    </Box>,
  );

  expect(computed(rule, "border-left-width")).toBe("4px");

  for (const [width, space] of [
    [399, lightTheme.spacings.space20],
    [400, lightTheme.spacings.space60],
  ] as const) {
    await page.viewport(width, 600);
    expect(computed(rule, "margin-left")).toBe(resolve("margin-left", space));
    expect(computed(rule, "margin-right")).toBe(resolve("margin-right", space));
  }
});
