import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { lightTheme } from "../../tokens/index.ts";
import { Box } from "../box/index.ts";
import { Table, THead, TBody, TFoot, Tr, Th, Td } from "./index.ts";

test("native headers identify both axes and the footer summarizes the body", async () => {
  const ref = createRef<HTMLTableElement>();
  const click = vi.fn();

  const wrapper = render(
    <Table aria-label="Tasks" id="summary" ref={ref}>
      <THead>
        <Tr>
          <Th scope="col">Agent</Th>
          <Th scope="col">Tasks</Th>
        </Tr>
      </THead>
      <TBody>
        <Tr>
          <Th scope="row">Adam</Th>
          <Td onClick={click}>35</Td>
        </Tr>
        <Tr>
          <Th scope="row">Amanda</Th>
          <Td>7</Td>
        </Tr>
      </TBody>
      <TFoot>
        <Tr>
          <Th scope="row">Total</Th>
          <Td>42</Td>
        </Tr>
      </TFoot>
    </Table>,
  );

  expect(wrapper).not.toHaveAttribute("role");
  expect(wrapper).not.toHaveAttribute("aria-label");
  expect(wrapper).not.toHaveAttribute("tabindex");
  expect(wrapper.id).toBe("summary");
  const table = ref.current!;
  expect(table).toHaveRole("table");
  expect(table).toHaveAccessibleName("Tasks");
  expect(table.offsetWidth).toBe(wrapper.clientWidth);
  expect(computed(table, "border-width")).toBe("1px");
  expect(computed(table, "table-layout")).toBe("auto");
  expect(computed(table, "border-spacing")).toBe("0px");
  const header = table.tHead!.rows[0]!.cells[0]!;
  expect(header).toHaveRole("columnheader");
  expect(computed(header, "border-bottom-width")).toBe("1px");
  expect(computed(table.tHead!, "position")).toBe("static");
  const [first, last] = table.tBodies[0]!.rows;
  expect(first!.cells[0]).toHaveRole("rowheader");
  expect(computed(first!, "vertical-align")).toBe("middle");
  expect(computed(first!.cells[1]!, "text-align")).toBe("left");
  expect(computed(first!.cells[1]!, "border-bottom-width")).toBe("1px");
  expect(computed(last!, "background-color")).toBe(computed(first!, "background-color"));

  for (const cell of last!.cells) {
    expect(computed(cell, "border-bottom-width")).toBe("0px");
  }

  for (const cell of table.tFoot!.rows[0]!.cells) {
    expect(computed(cell, "border-top-width")).toBe("1px");
    expect(computed(cell, "padding-top")).toBe(computed(header, "padding-top"));
    expect(computed(cell, "font-weight")).toBe(computed(header, "font-weight"));
  }

  await userEvent.click(page.getByRole("cell", { name: "35" }));
  expect(click).toHaveBeenCalledOnce();
});

test("fixed columns wrap long values and stripe even rows", () => {
  const table = render(
    <Table data-target striped style={{ width: 300 }} tableLayout="fixed" variant="borderless">
      <THead stickyHeader>
        <Tr>
          <Th scope="col" textAlign="center" width="size10">
            ID
          </Th>
          <Th scope="col">Message</Th>
        </Tr>
      </THead>
      <TBody>
        <Tr verticalAlign="top">
          <Td>1</Td>
          <Td>{"a".repeat(100)}</Td>
        </Tr>
        <Tr verticalAlign="bottom">
          <Td textAlign="right">2</Td>
          <Td>Sent</Td>
        </Tr>
      </TBody>
    </Table>,
  );

  expect(computed(table, "border-width")).toBe("0px");
  expect(computed(table, "table-layout")).toBe("fixed");
  const head = table.querySelector("thead")!;
  expect(computed(head, "position")).toBe("sticky");
  expect(computed(head, "top")).toBe("-1px");
  expect(computed(head.querySelector("th")!, "text-align")).toBe("center");
  expect(computed(head.querySelector("th")!, "width")).toBe(
    resolve("width", lightTheme.sizings.size10),
  );
  const [first, second] = table.querySelectorAll<HTMLTableRowElement>("tbody tr");
  expect(computed(first!.cells[1]!, "vertical-align")).toBe("top");
  expect(table.scrollWidth).toBeLessThanOrEqual(table.clientWidth);
  expect(computed(second!.cells[0]!, "vertical-align")).toBe("bottom");
  expect(computed(second!.cells[0]!, "text-align")).toBe("right");
  expect(computed(second!, "background-color")).toBe(
    resolve("background-color", lightTheme.backgroundColors.colorBackgroundRowStriped),
  );
});

test("scrolling keeps unwrapped content within reach of the keyboard", async () => {
  const wrapper = render(
    <div style={{ width: 180 }}>
      <Table aria-label="Message log" isActionable noWrap scrollHorizontally>
        <THead stickyHeader top="20px">
          <Tr>
            <Th scope="col" whiteSpace="normal">
              Message identifier
            </Th>
          </Tr>
        </THead>
        <TBody>
          <Tr>
            <Td>{"Long message ".repeat(20)}</Td>
          </Tr>
        </TBody>
      </Table>
    </div>,
  ).firstElementChild!;

  expect(wrapper).toHaveRole("region");
  expect(wrapper).toHaveAccessibleName("Message log");
  expect(wrapper.querySelector("table")).toHaveAccessibleName("Message log");
  expect(computed(wrapper, "overflow-x")).toBe("auto");
  expect(computed(wrapper, "box-shadow")).not.toBe("none");
  expect(computed(wrapper.querySelector("thead")!, "top")).toBe("20px");
  expect(computed(wrapper.querySelector("th")!, "white-space")).toBe("normal");
  expect(computed(wrapper.querySelector("td")!, "white-space")).toBe("nowrap");
  expect(wrapper.scrollWidth).toBeGreaterThan(wrapper.clientWidth);
  await userEvent.tab();
  expect(wrapper).toHaveFocus();
  await userEvent.keyboard("{ArrowRight}");
  await expect.poll(() => wrapper.scrollLeft).toBeGreaterThan(0);
});

test.each(["default", "borderless"] as const)(
  "consumer styles override the %s variant and part defaults",
  async (variant) => {
    const table = render(
      <Table borderWidth="borderWidth20" className="report" data-target variant={variant}>
        <THead backgroundColor="colorBackgroundBody">
          <Tr>
            <Th scope="col" textAlign="right">
              Tasks
            </Th>
          </Tr>
        </THead>
        <TBody color="colorTextWeak">
          <Tr _hover={{ backgroundColor: "colorBackgroundWeak" }}>
            <Td padding={["space20", "space40"]} style={{ textAlign: "center" }} textAlign="right">
              35
            </Td>
          </Tr>
        </TBody>
        <TFoot color="colorText">
          <Tr>
            <Td>35</Td>
          </Tr>
        </TFoot>
      </Table>,
    );

    expect(table).toHaveClass("report");
    expect(computed(table, "border-width")).toBe(lightTheme.borderWidths.borderWidth20);
    expect(computed(table.querySelector("thead")!, "background-color")).toBe(
      resolve("background-color", lightTheme.backgroundColors.colorBackgroundBody),
    );
    expect(computed(table.querySelector("th")!, "text-align")).toBe("right");
    expect(computed(table.querySelector("tbody")!, "color")).toBe(
      resolve("color", lightTheme.textColors.colorTextWeak),
    );
    expect(computed(table.querySelector("tfoot")!, "color")).toBe(
      resolve("color", lightTheme.textColors.colorText),
    );
    const cell = table.querySelector("td")!;
    expect(computed(cell, "text-align")).toBe("center");
    expect(computed(cell, "padding-top")).toBe(
      resolve(
        "padding-top",
        window.innerWidth >= 400 ? lightTheme.spacings.space40 : lightTheme.spacings.space20,
      ),
    );
    await userEvent.hover(page.getByRole("cell").first());
    expect(computed(cell.parentElement!, "background-color")).toBe(
      resolve("background-color", lightTheme.backgroundColors.colorBackgroundWeak),
    );
  },
);

test("row and cell overrides take precedence over stripes and section styles", () => {
  const table = render(
    <Table data-target striped>
      <THead>
        <Tr>
          <Th borderBottomWidth="borderWidth0" scope="col">
            Tasks
          </Th>
        </Tr>
      </THead>
      <TBody>
        <Tr>
          <Td>7</Td>
        </Tr>
        <Tr backgroundColor="colorBackgroundBody">
          <Td>3</Td>
        </Tr>
      </TBody>
      <TFoot>
        <Tr>
          <Td fontWeight="fontWeightNormal" paddingBlock="space20">
            10
          </Td>
        </Tr>
      </TFoot>
    </Table>,
  );

  expect(computed(table.querySelector("th")!, "border-bottom-width")).toBe("0px");
  expect(computed(table.querySelector("tbody tr:last-child")!, "background-color")).toBe(
    resolve("background-color", lightTheme.backgroundColors.colorBackgroundBody),
  );
  const total = table.querySelector("tfoot td")!;
  expect(computed(total, "font-weight")).toBe(lightTheme.fontWeights.fontWeightNormal);
  expect(computed(total, "padding-top")).toBe(resolve("padding-top", lightTheme.spacings.space20));
});

test("a caption can label both the scroll region and the table", () => {
  const region = render(
    <Table aria-labelledby="log" scrollHorizontally>
      <caption id="log">Recent messages</caption>
      <THead>
        <Tr>
          <Th scope="col">Time</Th>
        </Tr>
      </THead>
      <TBody>
        <Tr>
          <Td>12:00</Td>
        </Tr>
      </TBody>
    </Table>,
  );

  expect(region).toHaveRole("region");
  expect(region).toHaveAccessibleName("Recent messages");
  expect(region.querySelector("table")).toHaveAccessibleName("Recent messages");
});

test("a single scroll region keeps headings aligned while scrolling both ways", async () => {
  const region = render(
    <Box
      aria-label="Agent workload"
      maxHeight="size10"
      maxWidth="size20"
      overflow="auto"
      role="region"
      tabIndex={0}
    >
      <Table aria-label="Open tasks" minWidth="size50" tableLayout="fixed">
        <THead stickyHeader top="0">
          <Tr>
            <Th scope="col">Agent</Th>
            <Th scope="col">Tasks</Th>
          </Tr>
        </THead>
        <TBody>
          {["Adam", "Adriana", "Amanda", "Sofie"].map((name) => (
            <Tr key={name}>
              <Th scope="row">{name}</Th>
              <Td>7</Td>
            </Tr>
          ))}
        </TBody>
      </Table>
    </Box>,
  );

  await userEvent.tab();
  expect(region).toHaveFocus();
  expect(region).toHaveAccessibleName("Agent workload");
  const header = region.querySelector("thead")!;
  const row = region.querySelector("tbody tr")!;
  const start = row.getBoundingClientRect();
  region.scrollTo(100, 120);
  expect(region.scrollLeft).toBe(100);
  expect(region.scrollTop).toBe(120);
  expect(row.getBoundingClientRect().top).toBe(start.top - 120);
  expect(header.getBoundingClientRect().top).toBe(region.getBoundingClientRect().top);
  expect(header.getBoundingClientRect().left).toBe(start.left - 100);
});
