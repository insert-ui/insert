import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { Box } from "../box/index.ts";
import { Flex } from "./index.ts";

test("items share extra width by grow factor and shrink from their basis", () => {
  const row = render(
    <Flex>
      <Flex basis={100} grow shrink>
        One
      </Flex>
      <Flex basis="100px" grow={2} shrink>
        Two
      </Flex>
      <Flex basis="100">Three</Flex>
    </Flex>,
  );

  const widths = () => Array.from(row.children, (item) => item.getBoundingClientRect().width);
  row.setAttribute("style", "width: 600px");
  expect(widths()).toEqual([200, 300, 100]);
  row.setAttribute("style", "width: 200px");
  expect(widths()).toEqual([50, 50, 100]);
});

test("wrapping keeps visible children in reading and keyboard order", async () => {
  const row = render(
    <Flex style={{ width: 150 }} wrap>
      <Flex as="button" basis="60%">
        One
      </Flex>
      {null}
      <Flex hidden>Hidden</Flex>
      <>
        <Flex as="button" basis="60%">
          Two
        </Flex>
      </>
    </Flex>,
  );

  const first = row.firstElementChild!;
  const last = row.lastElementChild!;
  expect(row.children).toHaveLength(3);
  expect(row.children[1]!.getBoundingClientRect().width).toBe(0);
  expect(last.getBoundingClientRect().top).toBe(first.getBoundingClientRect().bottom);
  await userEvent.tab();
  expect(document.activeElement).toBe(first);
  await userEvent.tab();
  expect(document.activeElement).toBe(last);
});

test("a row starts at the top left and long children can shrink", () => {
  const row = render(
    <Flex style={{ width: 120 }}>
      <Flex>uninterruptedlongtextinsideanitem</Flex>
      <Flex basis={40}>End</Flex>
    </Flex>,
  );

  expect(computed(row, "display")).toBe("flex");
  expect(computed(row, "flex-direction")).toBe("row");
  expect(computed(row, "flex-wrap")).toBe("nowrap");
  expect(computed(row, "align-items")).toBe(resolve("align-items", "flex-start"));
  expect(computed(row, "justify-content")).toBe(resolve("justify-content", "flex-start"));
  expect(row.firstElementChild!.getBoundingClientRect().width).toBe(80);
});

test("as, ref, events and consumer styles apply to the same element", async () => {
  const ref = createRef<HTMLButtonElement>();
  const click = vi.fn();

  const button = render(
    <Flex
      _hover={{ alignItems: "end" }}
      aria-label="Save"
      as="button"
      className="save"
      display="inline-flex"
      onClick={click}
      ref={ref}
      style={{ flexWrap: "nowrap" }}
      wrap
    >
      Save
    </Flex>,
  );

  expect(ref.current).toBe(button);
  expect(button.classList.contains("save")).toBe(true);
  expect(button.getAttribute("aria-label")).toBe("Save");
  expect(computed(button, "display")).toBe("inline-flex");
  expect(computed(button, "flex-wrap")).toBe("nowrap");
  await userEvent.click(button);
  expect(click).toHaveBeenCalledOnce();
  expect(computed(button, "align-items")).toBe("end");
});

test("alignment follows the physical axes when the direction changes", async () => {
  const flex = render(
    <Flex
      hAlignContent={["center", null, "between", "left"]}
      vAlignContent={["bottom", "stretch", "top", "center"]}
      vertical={[true, false, null, true]}
      wrap={[false, true, null, false]}
    />,
  );

  for (const [width, direction, align, justify, wrap] of [
    [399, "column", "center", "flex-end", "nowrap"],
    [400, "row", "stretch", "center", "wrap"],
    [1024, "row", "flex-start", "space-between", "wrap"],
    [1232, "column", "flex-start", "center", "nowrap"],
  ] as const) {
    await page.viewport(width, 600);
    expect(computed(flex, "flex-direction")).toBe(direction);
    expect(computed(flex, "align-items")).toBe(resolve("align-items", align));
    expect(computed(flex, "justify-content")).toBe(resolve("justify-content", justify));
    expect(computed(flex, "flex-wrap")).toBe(wrap);
  }
});

test("responsive sizing keeps zero values and units", async () => {
  const item = render(
    <Flex
      basis={[0, "40%", "2rem", "auto"]}
      grow={[true, 2, null, false]}
      shrink={[false, true, 2, false]}
    />,
  );

  for (const [width, basis, grow, shrink] of [
    [399, "0px", "1", "0"],
    [400, "40%", "2", "1"],
    [1024, "32px", "2", "2"],
    [1232, "auto", "0", "0"],
  ] as const) {
    await page.viewport(width, 600);
    expect(computed(item, "flex-basis")).toBe(basis);
    expect(computed(item, "flex-grow")).toBe(grow);
    expect(computed(item, "flex-shrink")).toBe(shrink);
  }
});

test("Box overrides win at their own breakpoint without losing later layout changes", async () => {
  const item = render(
    <Flex
      alignItems={{ sm: "end" }}
      basis={800}
      flexGrow={{ sm: 3 }}
      grow={[true, null, 2]}
      hAlignContent="right"
      shrink
      vAlignContent="center"
      vertical={[false, null, true]}
    />,
  );

  for (const [width, alignment, factor] of [
    [399, "center", "1"],
    [400, "end", "3"],
    [1024, "flex-end", "2"],
  ] as const) {
    await page.viewport(width, 600);
    expect(computed(item, "align-items")).toBe(resolve("align-items", alignment));
    expect(computed(item, "flex-grow")).toBe(factor);
    expect(computed(item, "flex-shrink")).toBe("1");
  }
});

test("an explicit grow value resets a Box override even when it repeats the base", async () => {
  const item = render(<Flex flexGrow={{ sm: 3 }} grow={[1, null, 1]} />);

  for (const [width, factor] of [
    [399, "1"],
    [400, "3"],
    [1024, "1"],
  ] as const) {
    await page.viewport(width, 600);
    expect(computed(item, "flex-grow")).toBe(factor);
  }
});

test("false and zero reset overrides while null and missing entries keep them", async () => {
  const item = render(
    <Flex
      basis={[0, null, 0]}
      flexBasis={{ sm: "20px" }}
      flexDirection={{ sm: "column" }}
      flexGrow={{ sm: 2 }}
      flexShrink={{ sm: 3 }}
      flexWrap={{ sm: "wrap" }}
      grow={[false, null, null, 0]}
      shrink={[false, null, false]}
      vertical={[false, null, false]}
      wrap={[false, null, false]}
    />,
  );

  await page.viewport(400, 600);
  expect(computed(item, "flex-basis")).toBe("20px");
  expect(computed(item, "flex-direction")).toBe("column");
  expect(computed(item, "flex-shrink")).toBe("3");
  expect(computed(item, "flex-wrap")).toBe("wrap");
  await page.viewport(1024, 600);
  expect(computed(item, "flex-basis")).toBe("0px");
  expect(computed(item, "flex-direction")).toBe("row");
  expect(computed(item, "flex-shrink")).toBe("0");
  expect(computed(item, "flex-wrap")).toBe("nowrap");
  expect(computed(item, "flex-grow")).toBe("2");
  await page.viewport(1232, 600);
  expect(computed(item, "flex-grow")).toBe("0");
});

test("repeated alignment resets only its axis and same-breakpoint Box props win", async () => {
  const column = render(
    <Flex
      alignItems={{ sm: "end" }}
      hAlignContent={["center", "center", "center"]}
      justifyContent={{ sm: "start" }}
      vAlignContent={["bottom", null, null, "bottom"]}
      vertical
    />,
  );

  await page.viewport(400, 600);
  expect(computed(column, "align-items")).toBe("end");
  await page.viewport(1024, 600);
  expect(computed(column, "align-items")).toBe("center");
  expect(computed(column, "justify-content")).toBe("start");
  await page.viewport(1232, 600);
  expect(computed(column, "justify-content")).toBe(resolve("justify-content", "flex-end"));
});

for (const distribution of ["between", "around"] as const) {
  test(`${distribution} distributes a row and keeps a column at its natural item width`, async () => {
    const group = render(
      <Flex
        alignItems={{ md: "center" }}
        hAlignContent={distribution}
        style={{ width: 240 }}
        vertical={[false, true]}
      >
        <div>
          <span style={{ display: "block", width: 35 }}>One</span>
        </div>
        <div>Two</div>
      </Flex>,
    );

    const first = group.firstElementChild!;

    await page.viewport(399, 600);
    expect(computed(group, "justify-content")).toBe(`space-${distribution}`);
    await page.viewport(400, 600);
    expect(first.getBoundingClientRect().width).toBe(35);
    expect(first.getBoundingClientRect().left).toBe(group.getBoundingClientRect().left);
    await page.viewport(1024, 600);
    expect(computed(group, "align-items")).toBe("center");
  });
}

test("a column item keeps its content height unless the layout provides scrolling", async () => {
  const columns = render(
    <div>
      <Flex style={{ height: 80 }} vertical>
        <Flex basis={100} shrink>
          <Box style={{ height: 140 }}>Full height</Box>
        </Flex>
      </Flex>
      <Flex style={{ height: 80 }} vertical>
        <Flex basis={100} minHeight="size0" overflowY="auto" shrink>
          <Box alignItems="end" display="flex" style={{ height: 140 }}>
            <button type="button">Last action</button>
          </Box>
        </Flex>
      </Flex>
    </div>,
  );

  const full = columns.firstElementChild!.firstElementChild!;
  const scrolling = columns.lastElementChild!.firstElementChild!;
  const action = scrolling.querySelector("button")!;

  expect(full.clientHeight).toBe(140);
  expect(scrolling.clientHeight).toBe(80);
  expect(scrolling.scrollHeight).toBe(140);
  expect(action.getBoundingClientRect().top).toBeGreaterThan(
    scrolling.getBoundingClientRect().bottom,
  );
  await userEvent.tab();
  expect(document.activeElement).toBe(action);
  expect(action.getBoundingClientRect().bottom).toBeLessThanOrEqual(
    scrolling.getBoundingClientRect().bottom,
  );
});
