import { expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../tests/browser/render.ts";
import { lightTheme } from "../../tokens/index.ts";
import { Box } from "./index.ts";

const { space100, space20, space40, space60, space70 } = lightTheme.spacings;

const { size10, size40 } = lightTheme.sizings;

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

test("a later css entry replaces the same prop but not a narrower one", () => {
  const box = render(
    <Box
      css={[
        { paddingInlineStart: "space20", paddingX: "space100" },
        { paddingX: "space40", paddingY: "space60" },
      ]}
    />,
  );

  expect(computed(box, "padding-left")).toBe(resolve("padding-left", space20));
  expect(computed(box, "padding-right")).toBe(resolve("padding-right", space40));
  expect(computed(box, "padding-top")).toBe(resolve("padding-top", space60));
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

// Known bug: Box renders the paddingX class, but Panda generates no rule for it. Use a token that no
// other test uses, or that test's rule hides the bug.
test.fails("paddingX applies when a later paddingInline is undefined", () => {
  const isOpen: boolean = document.body.hasAttribute("data-open");

  const box = render(
    <Box css={[{ paddingX: "space70" }, { paddingInline: isOpen ? "space20" : undefined }]} />,
  );

  expect(computed(box, "padding-left")).toBe(resolve("padding-left", space70));
});
