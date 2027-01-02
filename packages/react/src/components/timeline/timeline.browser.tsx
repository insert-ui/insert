import IconPhone from "@tabler/icons-react/icons/IconPhone";
import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { lightTheme } from "../../tokens/index.ts";
import { Timeline, TimelineItem, TimelineItemGroup } from "./index.ts";

test("nested lists preserve event order and only top-level markers connect in RTL", async () => {
  await page.viewport(320, 600);
  const list = createRef<HTMLOListElement>();
  const group = createRef<HTMLLIElement>();
  const item = createRef<HTMLLIElement>();
  let clicked: HTMLLIElement | undefined;

  const root = render(
    <Timeline aria-label="Calls" dir="rtl" ref={list}>
      <TimelineItemGroup
        icon={IconPhone}
        onClick={(event) => {
          clicked = event.currentTarget;
        }}
        ref={group}
        timestamp="Yesterday"
      >
        <TimelineItem icon={IconPhone} title="Incoming" />
        <TimelineItemGroup timestamp="Evening">
          <TimelineItem timestamp="18:00" title="Answered" />
        </TimelineItemGroup>
      </TimelineItemGroup>
      <TimelineItem element="CALL" ref={item} timestamp="Today" title={"Unbroken".repeat(15)}>
        Callback
      </TimelineItem>
      <TimelineItem hidden title="Archived" />
    </Timeline>,
  );

  expect(list.current).toBe(root);
  expect(root.tagName).toBe("OL");
  expect(root).toHaveAccessibleName("Calls");
  expect(root).toHaveAttribute("data-paste-element", "TIMELINE");
  expect([...root.querySelectorAll("ol")].map((node) => node.getAttribute("aria-label"))).toEqual([
    "Yesterday",
    "Evening",
  ]);
  expect([...root.querySelectorAll("li")].map((node) => node.textContent)).toEqual([
    expect.stringContaining("YesterdayIncomingEveningAnswered"),
    "Incoming",
    "EveningAnswered18:00",
    "Answered18:00",
    expect.stringContaining("TodayCallback"),
    "Archived",
  ]);
  await page.getByText("Incoming").click();
  expect(clicked).toBe(group.current);
  expect(item.current).toHaveAttribute("data-paste-element", "CALL");
  const markers = root.querySelectorAll("[aria-hidden=true][data-paste-element$='_SEPARATOR']");
  const first = markers.item(0);
  expect(first.querySelector("svg")).toHaveAttribute("aria-hidden", "true");

  for (const nested of [...markers].slice(1, 4)) {
    expect(nested).not.toBeVisible();
  }

  const last = root.querySelector("[data-paste-element='CALL_SEPARATOR']");
  expect(last).toBeVisible();
  expect(first.getBoundingClientRect().right).toBe(root.getBoundingClientRect().right);
  expect(first.getBoundingClientRect().bottom).toBe(last?.getBoundingClientRect().top);
  const line = getComputedStyle(first, "::after");
  expect(line.borderInlineStartStyle).toBe("solid");
  expect(Number.parseFloat(line.height)).toBeGreaterThan(0);
  expect(getComputedStyle(markers.item(4), "::after").content).toBe("none");
  expect(root.scrollWidth).toBe(root.clientWidth);
  expect(
    root.querySelector("[data-paste-element='CALL_TITLE']")?.getBoundingClientRect().height,
  ).toBeGreaterThan(40);
});

test("the truncated action and disclosure have independent names, keyboard actions and focus", async () => {
  await page.viewport(320, 600);
  const title = "Invoice billing issue for March cycle resolved after payment";
  const activate = vi.fn();
  render(
    <Timeline>
      <TimelineItem
        collapsible
        collapsibleHeading="Ignored"
        onClick={(event) => activate(event.currentTarget)}
        timestamp="9 am"
        title={title}
      >
        <a href="#call">Transcript</a>
      </TimelineItem>
      <TimelineItem disabled onClick={activate} title="Unavailable" />
      <TimelineItem collapsible collapsibleHeading="More details" title="Invoice">
        Amount
      </TimelineItem>
      <TimelineItem
        collapsible
        collapsibleLabelText="Call details"
        timestamp="Yesterday"
        title="Call"
      >
        Agent
      </TimelineItem>
    </Timeline>,
  );
  const action = page.getByRole("button", { name: title });
  const toggle = page.getByRole("button", { name: "9 am" });
  const line = page.getByText(title).element();
  expect(line).toHaveAttribute("title", title);
  expect(line).toHaveStyle({ textOverflow: "ellipsis" });
  expect(line.scrollWidth).toBeGreaterThan(line.clientWidth);
  await userEvent.tab();
  await expect.element(action).toHaveFocus();
  await userEvent.keyboard("{Enter}");
  expect(activate).toHaveBeenCalledWith(action.element());
  await expect.element(toggle).toHaveAttribute("aria-expanded", "false");
  await userEvent.tab();
  await expect.element(toggle).toHaveFocus();
  await userEvent.keyboard("[Space]");
  await expect.element(toggle).toHaveAttribute("aria-expanded", "true");
  await userEvent.tab();
  await expect.element(page.getByRole("link")).toHaveFocus();
  await userEvent.tab({ shift: true });
  await userEvent.keyboard("{Enter}");
  await expect.element(toggle).toHaveFocus();
  await expect.element(page.getByText("Transcript")).not.toBeVisible();
  await expect.element(page.getByRole("button", { name: "Unavailable" })).toBeDisabled();
  await userEvent.tab();
  await expect.element(page.getByRole("button", { name: "More details" })).toHaveFocus();
  await userEvent.tab();
  await expect.element(page.getByRole("button", { name: "Call details" })).toHaveFocus();
  await expect.element(page.getByText("Yesterday")).toBeVisible();
  expect(activate).toHaveBeenCalledTimes(1);
});

test("responsive and hover overrides retain unrelated defaults on all public parts", async () => {
  await page.viewport(375, 600);

  const root = render(
    <Timeline
      _hover={{ backgroundColor: "colorBackgroundStrong" }}
      className="history"
      margin={{ md: "space40" }}
    >
      <TimelineItemGroup
        _hover={{ backgroundColor: "colorBackgroundStrong" }}
        columnGap={{ md: "space0" }}
        timestamp="Today"
      >
        <TimelineItem
          _hover={{ backgroundColor: "colorBackgroundStrong" }}
          columnGap={{ md: "space0" }}
          style={{ opacity: 0.9 }}
          title="Saved"
        />
      </TimelineItemGroup>
    </Timeline>,
  );

  const rows = root.querySelectorAll("li");
  expect(root).toHaveClass("history");
  expect(root).toHaveStyle({ listStyleType: "none", margin: "0px", padding: "0px" });
  expect(rows[1]).toHaveStyle({ opacity: "0.9" });
  const gap = resolve("column-gap", lightTheme.spacings.space50);

  for (const row of rows) {
    expect(row).toHaveStyle({ columnGap: gap, display: "flex" });
  }

  await userEvent.hover(page.getByText("Saved"));

  for (const part of [root, ...rows]) {
    expect(computed(part, "background-color")).toBe(
      resolve("background-color", lightTheme.backgroundColors.colorBackgroundStrong),
    );
  }

  await page.viewport(1024, 600);
  expect(root).toHaveStyle({
    listStyleType: "none",
    margin: resolve("margin", lightTheme.spacings.space40),
    padding: "0px",
  });

  for (const row of rows) {
    expect(row).toHaveStyle({ columnGap: "0px", display: "flex", rowGap: gap });
  }
});

test("display overrides respect hidden on lists, groups and events", () => {
  const root = render(
    <Timeline display="grid" hidden>
      <TimelineItemGroup display="flex" hidden>
        <TimelineItem display="block" hidden title="Hidden" />
      </TimelineItemGroup>
    </Timeline>,
  );

  for (const part of [root, ...root.querySelectorAll("li")]) {
    expect(computed(part, "display")).toBe("none");
  }
});

test("custom connector styles keep the line between events only", () => {
  const root = render(
    <Timeline
      {...{
        '& [data-paste-element="CALL_SEPARATOR"]::after': {
          borderInlineStartWidth: "borderWidth30",
        },
      }}
    >
      <TimelineItem element="CALL" title="Incoming" />
      <TimelineItem element="CALL" title="Answered" />
    </Timeline>,
  );

  const markers = root.querySelectorAll('[data-paste-element="CALL_SEPARATOR"]');
  const line = getComputedStyle(markers.item(0), "::after");
  expect(line.borderInlineStartWidth).toBe(resolve("width", lightTheme.borderWidths.borderWidth30));
  expect(line.borderInlineStartStyle).toBe("solid");
  expect(getComputedStyle(markers.item(1), "::after").content).toBe("none");
});

test("connectors follow visible siblings across breakpoint changes in RTL", async () => {
  const root = render(
    <Timeline dir="rtl">
      <TimelineItem title="First" />
      <TimelineItem display="none" title="Skipped" />
      <TimelineItem title="Second" />
      <TimelineItem display={{ base: "none", md: "none", sm: "flex" }} title="Third" />
      <TimelineItemGroup display={["none", "none", "flex", "none"]}>
        <TimelineItem title="Fourth" />
      </TimelineItemGroup>
      <TimelineItem display="flex" style={{ display: "none" }} title="Archived" />
      <TimelineItemGroup display="none">
        <TimelineItem title="Hidden group" />
      </TimelineItemGroup>
      <TimelineItem hidden title="Hidden" />
    </Timeline>,
  );

  const rows = root.querySelectorAll(":scope > li");
  const markers = root.querySelectorAll(":scope > li > [aria-hidden=true]");
  const line = (index: number) => getComputedStyle(markers.item(index), "::after").content;

  for (const width of [320, 400, 1024, 1232, 1024, 400, 320]) {
    await page.viewport(width, 600);
    expect(line(0)).toBe('""');
    const third = width >= 400 && width < 1024;
    const group = width >= 1024 && width < 1232;
    expect(computed(rows.item(3), "display")).toBe(third ? "flex" : "none");
    expect(computed(rows.item(4), "display")).toBe(group ? "flex" : "none");
    expect(line(2)).toBe(third || group ? '""' : "none");
    expect(line(group ? 4 : 3)).toBe("none");
  }
});
