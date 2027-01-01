import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { lightTheme as theme } from "../../tokens/index.ts";
import {
  List,
  ListItem,
  OrderedDisplayList,
  OrderedDisplayListHeading,
  OrderedDisplayListItem,
  OrderedList,
  UnorderedList,
} from "./index.ts";

test("list markers, spacing and native attributes survive nesting", async () => {
  const ref = createRef<HTMLOListElement>();
  const onClick = vi.fn();

  const list = render(
    <OrderedList aria-label="Steps" ref={ref} start={4}>
      <ListItem value={6}>
        Pack
        <UnorderedList marginBottom="space0">
          <ListItem onClick={onClick}>Tickets</ListItem>
        </UnorderedList>
      </ListItem>
    </OrderedList>,
  );

  await expect.element(page.getByRole("list", { name: "Steps" })).toBeVisible();
  expect(ref.current).toBe(list);
  expect(ref.current?.start).toBe(4);
  expect(computed(list, "list-style-type")).toBe("decimal");
  expect(computed(list, "margin-left")).toBe(resolve("margin-left", theme.spacings.space70));
  expect(computed(list, "margin-bottom")).toBe(resolve("margin-bottom", theme.spacings.space70));
  const item = list.querySelectorAll("li").item(0);
  expect(item.value).toBe(6);

  for (const side of ["margin-top", "margin-bottom"]) {
    expect(computed(item, side)).toBe(resolve(side, theme.spacings.space30));
  }

  expect(computed(item, "line-height")).toBe(
    resolve("line-height", theme.lineHeights.lineHeight40),
  );
  const nested = item.querySelectorAll("ul").item(0);
  expect(computed(nested, "list-style-type")).toBe("disc");
  expect(computed(nested, "margin-bottom")).toBe("0px");
  await userEvent.click(page.getByText("Tickets"));
  expect(onClick).toHaveBeenCalledOnce();
});

test.each([
  ["heading20", "space100", "fontSize70", "fontSize40"],
  ["heading30", "space90", "fontSize60", "fontSize40"],
  ["heading40", "space80", "fontSize40", "fontSize30"],
  ["heading50", "space70", "fontSize30", "fontSize30"],
  ["heading60", "space60", "fontSize20", "fontSize20"],
] as const)("%s aligns the number and title and spaces the steps", (variant, gap, title, body) => {
  const list = render(
    <OrderedDisplayList variant={variant}>
      <OrderedDisplayListItem>
        <OrderedDisplayListHeading as="h3">Choose a plan</OrderedDisplayListHeading>Compare prices.
      </OrderedDisplayListItem>
      <OrderedDisplayListItem>Confirm.</OrderedDisplayListItem>
    </OrderedDisplayList>,
  );

  expect(list.tagName).toBe("OL");
  expect(computed(list, "gap")).toBe(resolve("gap", theme.spacings[gap]));
  expect(computed(list, "margin-bottom")).toBe(resolve("margin-bottom", theme.spacings.space70));
  const item = list.querySelectorAll("li").item(0);
  const heading = item.querySelectorAll("h3").item(0);
  expect(computed(item, "font-size")).toBe(resolve("font-size", theme.fontSizes[body]));
  expect(computed(heading, "font-size")).toBe(resolve("font-size", theme.fontSizes[title]));
  expect(computed(heading, "margin-bottom")).toBe("0px");
  const marker = getComputedStyle(item.querySelectorAll("div").item(0), "::before");
  expect(marker.content).toBe("counter(list-item)");
  expect(marker.fontSize).toBe(computed(heading, "font-size"));
  expect(marker.lineHeight).toBe(computed(heading, "line-height"));
  expect(marker.color).toBe(resolve("color", theme.textColors.colorTextWeak));
});

test("the nearest list sets the heading size and each part accepts overrides", () => {
  const title = createRef<HTMLDivElement>();

  const list = render(
    <OrderedDisplayList gap="space0" marginBottom="space0">
      <OrderedDisplayListItem fontSize="fontSize50">
        <OrderedDisplayListHeading className="title" ref={title} style={{ fontWeight: 400 }}>
          First
        </OrderedDisplayListHeading>
        <OrderedDisplayList variant="heading60">
          <OrderedDisplayListItem>
            <OrderedDisplayListHeading as="h4" marginBottom="space40">
              Next
            </OrderedDisplayListHeading>
          </OrderedDisplayListItem>
        </OrderedDisplayList>
      </OrderedDisplayListItem>
    </OrderedDisplayList>,
  );

  expect(computed(list, "gap")).toBe("0px");
  expect(computed(list, "margin-bottom")).toBe("0px");
  expect(computed(list.querySelectorAll("li").item(0), "font-size")).toBe(
    resolve("font-size", theme.fontSizes.fontSize50),
  );
  const first = list.querySelectorAll(".title").item(0);
  expect(title.current).toBe(first);
  expect(computed(first, "font-weight")).toBe("400");
  expect(computed(first, "font-size")).toBe(resolve("font-size", theme.fontSizes.fontSize60));
  const next = list.querySelectorAll("h4").item(0);
  expect(computed(next, "font-size")).toBe(resolve("font-size", theme.fontSizes.fontSize20));
  expect(computed(next, "margin-bottom")).toBe(resolve("margin-bottom", theme.spacings.space40));
});

test("display overrides keep hidden elements out of layout until revealed", () => {
  const group = render(
    <div>
      <List as="ul" display="flex" hidden>
        <ListItem display="block" hidden>
          Ticket
        </ListItem>
      </List>
      <OrderedDisplayList hidden>
        <OrderedDisplayListItem display="grid" hidden>
          <OrderedDisplayListHeading hidden>Pack</OrderedDisplayListHeading>
        </OrderedDisplayListItem>
      </OrderedDisplayList>
    </div>,
  );

  for (const part of group.querySelectorAll("[hidden]")) {
    expect(computed(part, "display")).toBe("none");
    part.setAttribute("hidden", "Until-Found");
    expect(computed(part, "content-visibility")).toBe("hidden");
    part.removeAttribute("hidden");
    expect(computed(part, "display")).not.toBe("none");
  }
});

test("larger breakpoints preserve default markers and spacing on small screens", async () => {
  const group = render(
    <div>
      <OrderedList listStyleType={{ sm: "upper-roman" }} marginBottom={{ sm: "space40" }}>
        <ListItem>First</ListItem>
      </OrderedList>
      <OrderedDisplayList>
        <OrderedDisplayListItem>
          <OrderedDisplayListHeading as="h2" marginBottom={{ sm: "space40" }}>
            Review
          </OrderedDisplayListHeading>
        </OrderedDisplayListItem>
      </OrderedDisplayList>
    </div>,
  );

  const list = group.querySelectorAll("ol").item(0);
  const title = group.querySelectorAll("h2").item(0);

  await page.viewport(399, 600);
  expect(computed(list, "list-style-type")).toBe("decimal");
  expect(computed(list, "margin-bottom")).toBe(resolve("margin-bottom", theme.spacings.space70));
  expect(computed(title, "margin-bottom")).toBe("0px");
  await page.viewport(400, 600);
  expect(computed(list, "list-style-type")).toBe("upper-roman");
  expect(computed(list, "margin-bottom")).toBe(resolve("margin-bottom", theme.spacings.space40));
  expect(computed(title, "margin-bottom")).toBe(resolve("margin-bottom", theme.spacings.space40));
});

test("a display step can restart a countdown", () => {
  const ref = createRef<HTMLLIElement>();

  const list = render(
    <OrderedDisplayList reversed start={5}>
      <OrderedDisplayListItem>Check the launch area.</OrderedDisplayListItem>
      <OrderedDisplayListItem ref={ref} value={2}>
        Start the engines.
      </OrderedDisplayListItem>
      <OrderedDisplayListItem>Lift off.</OrderedDisplayListItem>
    </OrderedDisplayList>,
  );

  const step = list.querySelectorAll("li").item(1);

  expect(list.hasAttribute("reversed")).toBe(true);
  expect(list.getAttribute("start")).toBe("5");
  expect(ref.current).toBe(step);
  expect(step.value).toBe(2);
  expect(computed(step, "counter-set")).toBe("list-item 2");
});

test.each([
  ["1", "decimal"],
  ["a", "lower-alpha"],
  ["A", "upper-alpha"],
  ["i", "lower-roman"],
  ["I", "upper-roman"],
] as const)("ordered lists honor type %s and explicit marker styles", (type, marker) => {
  const group = render(
    <div>
      <OrderedList reversed start={4} type={type}>
        <ListItem>Fourth</ListItem>
        <ListItem>Third</ListItem>
      </OrderedList>
      <OrderedList listStyleType="square" type={type}>
        <ListItem>Custom marker</ListItem>
      </OrderedList>
    </div>,
  );

  const lists = group.querySelectorAll("ol");
  const numbered = lists.item(0);

  expect(numbered.type).toBe(type);
  expect(numbered.reversed).toBe(true);
  expect(numbered.start).toBe(4);
  expect(computed(numbered, "list-style-type")).toBe(marker);
  expect(computed(lists.item(1), "list-style-type")).toBe("square");
});
