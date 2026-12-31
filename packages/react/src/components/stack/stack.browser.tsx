import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { lightTheme } from "../../tokens/index.ts";
import { Stack } from "./index.ts";

const { space20, space60 } = lightTheme.spacings;

test("direction, alignment, wrapping and gap change at independent breakpoints", async () => {
  const stack = render(
    <Stack
      gap={["space20", null, "space60"]}
      orientation={["vertical", "horizontal", "vertical", "horizontal"]}
    >
      <span>One</span>
      <span>Two</span>
    </Stack>,
  );

  for (const [width, direction, alignment, wrap, gap] of [
    [399, "column", "stretch", "nowrap", space20],
    [400, "row", "center", "wrap", space20],
    [1024, "column", "stretch", "nowrap", space60],
    [1232, "row", "center", "wrap", space60],
  ] as const) {
    await page.viewport(width, 600);
    expect(computed(stack, "flex-direction")).toBe(direction);
    expect(computed(stack, "align-items")).toBe(alignment);
    expect(computed(stack, "flex-wrap")).toBe(wrap);
    expect(computed(stack, "gap")).toBe(resolve("gap", gap));
  }
});

test("wrapped rows have one gap between visible items and none around the edges", () => {
  const stack = render(
    <Stack gap="space40" orientation="horizontal" style={{ width: 112 }}>
      <span style={{ width: 50 }}>One</span>
      {null}
      <>
        <span hidden>Hidden</span>
        <span style={{ width: 50 }}>Two</span>
      </>
      <span style={{ width: 50 }}>Three</span>
    </Stack>,
  );

  const bounds = stack.getBoundingClientRect();

  const [first, second, third] = [...stack.querySelectorAll("span:not([hidden])")].map((item) =>
    item.getBoundingClientRect(),
  );

  expect(first!.left).toBe(bounds.left);
  expect(first!.top).toBe(bounds.top);
  expect(second!.left - first!.right).toBe(12);
  expect(second!.right).toBe(bounds.right);
  expect(third!.left).toBe(bounds.left);
  expect(third!.top - first!.bottom).toBe(12);
  expect(third!.bottom).toBe(bounds.bottom);
});

test("vertical items stretch and text takes a single gap beside a visible child", () => {
  const stack = render(
    <Stack gap="space40" lineHeight="lineHeight30" orientation="vertical">
      Total {3}
      <span>Details</span>
      {false}
      <span hidden>Hidden</span>
    </Stack>,
  );

  const details = stack.querySelector("span")!.getBoundingClientRect();
  const bounds = stack.getBoundingClientRect();
  expect(stack.textContent).toContain("Total 3");
  expect(details.width).toBe(bounds.width);
  expect(details.bottom).toBe(bounds.bottom);
  expect(details.top - bounds.top - details.height).toBe(12);
});

test("as, ref, events, responsive overrides and inline styles reach the root", async () => {
  const ref = createRef<HTMLUListElement>();
  const click = vi.fn();

  const stack = render(
    <Stack
      _hover={{ gap: "space60" }}
      alignItems={{ sm: "end" }}
      aria-label="Results"
      as="ul"
      className="results"
      gap="space40"
      onClick={click}
      orientation="horizontal"
      ref={ref}
      style={{ flexWrap: "nowrap" }}
    >
      <li>One</li>
    </Stack>,
  );

  expect(ref.current).toBe(stack);
  expect(stack.tagName).toBe("UL");
  expect(stack.classList.contains("results")).toBe(true);
  expect(stack.getAttribute("aria-label")).toBe("Results");
  await page.viewport(399, 600);
  expect(computed(stack, "align-items")).toBe("center");
  await page.viewport(400, 600);
  expect(computed(stack, "align-items")).toBe("end");
  expect(computed(stack, "flex-wrap")).toBe("nowrap");
  await userEvent.click(stack);
  expect(click).toHaveBeenCalledOnce();
  expect(computed(stack, "gap")).toBe(resolve("gap", space60));
});

test("a hidden Stack takes no space between visible items", () => {
  const stack = render(
    <Stack gap="space40" orientation="vertical">
      <span>First</span>
      <Stack gap="space20" hidden orientation="horizontal">
        Hidden
      </Stack>
      <span>Last</span>
    </Stack>,
  );

  const first = stack.firstElementChild!.getBoundingClientRect();
  const last = stack.lastElementChild!.getBoundingClientRect();

  expect(last.top - first.bottom).toBe(12);
});

function Panel({
  className,
  orientation = "col",
}: {
  className?: string;
  orientation?: "row" | "col";
}) {
  return <section className={className} data-direction={orientation} />;
}

test("a custom root keeps its own optional orientation default", () => {
  const stack = render(<Stack as={Panel} gap="space40" orientation="horizontal" />);

  expect(stack.getAttribute("data-direction")).toBe("col");
  expect(computed(stack, "flex-direction")).toBe("row");
});
