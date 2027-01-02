import type { FC } from "react";
import { expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { lightTheme } from "../../tokens/index.ts";
import { cva } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "./index.ts";

const { space100, space190, space20, space40, space60 } = lightTheme.spacings;

const { size10, size40 } = lightTheme.sizings;

const { colorText, colorTextError } = lightTheme.textColors;

test.each([
  {
    broad: "margin-right",
    element: <Box marginInlineStart="space20" marginX="space100" />,
    narrow: "margin-left",
  },
  {
    broad: "margin-left",
    element: <Box marginInlineEnd="space20" marginX="space100" />,
    narrow: "margin-right",
  },
  {
    broad: "margin-bottom",
    element: <Box marginBlockStart="space20" marginY="space100" />,
    narrow: "margin-top",
  },
  {
    broad: "margin-top",
    element: <Box marginBlockEnd="space20" marginY="space100" />,
    narrow: "margin-bottom",
  },
  {
    broad: "padding-right",
    element: <Box paddingInlineStart="space20" paddingX="space100" />,
    narrow: "padding-left",
  },
  {
    broad: "padding-left",
    element: <Box paddingInlineEnd="space20" paddingX="space100" />,
    narrow: "padding-right",
  },
  {
    broad: "padding-bottom",
    element: <Box paddingBlockStart="space20" paddingY="space100" />,
    narrow: "padding-top",
  },
  {
    broad: "padding-top",
    element: <Box paddingBlockEnd="space20" paddingY="space100" />,
    narrow: "padding-bottom",
  },
])(
  "a start or end prop sets $narrow and the axis prop still sets $broad",
  ({ broad, element, narrow }) => {
    const box = render(element);

    expect(computed(box, narrow)).toBe(resolve(narrow, space20));
    expect(computed(box, broad)).toBe(resolve(broad, space100));
  },
);

test.each([
  {
    broad: "height",
    element: <Box inlineSize="size10" size="size40" />,
    name: "inlineSize",
    narrow: "width",
  },
  {
    broad: "width",
    element: <Box blockSize="size10" size="size40" />,
    name: "blockSize",
    narrow: "height",
  },
  {
    broad: "height",
    element: <Box size="size40" width="size10" />,
    name: "width",
    narrow: "width",
  },
  {
    broad: "width",
    element: <Box height="size10" size="size40" />,
    name: "height",
    narrow: "height",
  },
])("$name sets $narrow and size still sets $broad", ({ broad, element, narrow }) => {
  const box = render(element);

  expect(computed(box, narrow)).toBe(resolve(narrow, size10));
  expect(computed(box, broad)).toBe(resolve(broad, size40));
});

test("responsive values apply from their breakpoint and keep the narrower prop on top", async () => {
  const box = render(
    <Box
      paddingInlineStart={[null, "space20", null, "space40"]}
      paddingX={["space40", "space100", null, "space60"]}
    />,
  );

  const padding = () => [computed(box, "padding-left"), computed(box, "padding-right")];

  for (const [width, left, right] of [
    [399, space40, space40],
    [400, space20, space100],
    [1231, space20, space100],
    [1232, space40, space60],
  ] as const) {
    await page.viewport(width, 600);
    expect(padding()).toEqual([resolve("padding-left", left), resolve("padding-right", right)]);
  }
});

test("hover styles apply on hover and keep the narrower prop on top", async () => {
  const box = render(
    <Box
      _hover={{ paddingInlineStart: "space20", paddingX: "space100" }}
      height="size10"
      paddingX="space40"
    />,
  );

  expect(computed(box, "padding-left")).toBe(resolve("padding-left", space40));

  await userEvent.hover(box);

  expect(computed(box, "padding-left")).toBe(resolve("padding-left", space20));
  expect(computed(box, "padding-right")).toBe(resolve("padding-right", space100));
});

test("inline style beats a style prop", () => {
  const box = render(<Box padding="space100" style={{ padding: 1 }} />);

  expect(computed(box, "padding-left")).toBe("1px");
});

const Action = styled(
  // SAFETY: Box accepts these props. The cast fixes the element, because styled() cannot infer it.
  Box as FC<BoxProps<"button">>,
  cva({
    base: { _hover: { color: "colorTextLink", opacity: 0.5 }, color: "colorText" },
    variants: { size: { small: { padding: ["space20", "space40", "space60"] } } },
  }),
);

test("style props replace a variant's styles only for the same breakpoint and state", async () => {
  const button = render(
    <Action
      _hover={{ color: "colorTextError" }}
      as="button"
      padding={[null, null, "space100"]}
      size="small"
    />,
  );

  for (const [width, padding] of [
    [399, space20],
    [400, space40],
    [1024, space100],
  ] as const) {
    await page.viewport(width, 600);
    expect(computed(button, "padding-left")).toBe(resolve("padding-left", padding));
  }

  expect(computed(button, "color")).toBe(resolve("color", colorText));

  await userEvent.hover(button);

  expect(computed(button, "color")).toBe(resolve("color", colorTextError));
  expect(computed(button, "opacity")).toBe("0.5");
});

test("a shorthand and its full name replace each other", () => {
  const target = render(
    <div data-target>
      <Action as="button" p="space100" size="small" />
      <Box {...{ padding: "space40" }} {...{ p: "space60" }} />
      <Box {...{ p: "space60" }} {...{ padding: "space40" }} />
      <Box p="space100" pl="space20" />
      <Box size="size40" w="size10" />
    </div>,
  );

  const [variant, shorthandLast, fullNameLast, narrower, sized] = target.children;

  expect(computed(variant!, "padding-left")).toBe(resolve("padding-left", space100));
  expect(computed(shorthandLast!, "padding-left")).toBe(resolve("padding-left", space60));
  expect(computed(fullNameLast!, "padding-left")).toBe(resolve("padding-left", space40));
  expect(computed(narrower!, "padding-left")).toBe(resolve("padding-left", space20));
  expect(computed(narrower!, "padding-right")).toBe(resolve("padding-right", space100));
  expect(computed(sized!, "width")).toBe(resolve("width", size10));
  expect(computed(sized!, "height")).toBe(resolve("height", size40));
});

test("Box and its variants ignore css and keep it off the element", () => {
  // JSON hides css from TypeScript, as untyped JavaScript would.
  const untyped = JSON.parse('{ "css": { "padding": "space100" } }');

  const target = render(
    <div data-target>
      <Box padding="space100" />
      <Box {...untyped} />
      <Action {...untyped} as="button" size="small" />
    </div>,
  );

  const [control, box, button] = target.children;

  expect(computed(control!, "padding-top")).toBe(resolve("padding-top", space100));
  expect(computed(box!, "padding-top")).toBe("0px");
  expect(computed(button!, "padding-top")).not.toBe(resolve("padding-top", space100));
  expect(box!.hasAttribute("css")).toBe(false);
  expect(button!.hasAttribute("css")).toBe(false);
});

// Known bug: Box renders the paddingInline class, but Panda generates no rule for it. The bug needs the
// conditional prop last. Use a token that no other test uses, or that test's rule hides the bug.
test.fails("paddingInline applies when a later paddingX is undefined", () => {
  const isOpen: boolean = document.body.hasAttribute("data-open");

  const box = render(<Box paddingInline="space190" paddingX={isOpen ? "space20" : undefined} />);

  expect(computed(box, "padding-left")).toBe(resolve("padding-left", space190));
});

test("a disabled native button ignores hover styles", async () => {
  const button = render(
    <Box _hover={{ color: "colorTextError" }} as="button" color="colorText" disabled>
      Save
    </Box>,
  );

  await userEvent.hover(button, { force: true });
  expect(computed(button, "color")).toBe(resolve("color", colorText));
});
