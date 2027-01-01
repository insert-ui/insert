import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { darkTheme, lightTheme } from "../../tokens/index.ts";
import { Card } from "./index.ts";

test.each([
  { name: "light", theme: lightTheme },
  { name: "dark", theme: darkTheme },
])("card surface in $name", ({ name, theme }) => {
  const card = render(
    <Card data-panda-theme={name} padding={undefined}>
      Messages
    </Card>,
  );

  expect(card).toHaveRole("article");
  expect(computed(card, "background-color")).toBe(
    resolve("background-color", theme.backgroundColors.colorBackgroundWeakest),
  );
  expect(computed(card, "border")).toBe(
    `1px solid ${resolve("border-color", theme.borderColors.colorBorderWeaker)}`,
  );
  expect(computed(card, "border-radius")).toBe(
    resolve("border-radius", theme.radii.borderRadius30),
  );
  expect(computed(card, "padding")).toBe("36px");
  expect(computed(card, "margin")).toBe("0px");
});

test.each([240, 800])("sizing in a %ipx parent", (width) => {
  const group = render(
    <div style={{ width }}>
      <Card>Short</Card>
      <div style={{ alignItems: "start", display: "flex", height: 240 }}>
        <Card fillHeight>Short</Card>
      </div>
      <div style={{ alignItems: "start", display: "flex", height: 240 }}>
        <Card fillWidth>Short</Card>
      </div>
      <div style={{ alignItems: "start", display: "flex", height: 240 }}>
        <Card fillHeight fillWidth>
          Short
        </Card>
      </div>
    </div>,
  );

  const cards = group.querySelectorAll("article");
  const normal = cards.item(0).getBoundingClientRect();
  expect(normal.width).toBe(width);
  expect(normal.height).toBeLessThan(240);
  const tall = cards.item(1).getBoundingClientRect();
  expect(tall.width).toBeLessThan(width);
  expect(tall.height).toBe(240);
  expect(cards.item(2).getBoundingClientRect()).toMatchObject({ height: normal.height, width });
  expect(cards.item(3).getBoundingClientRect()).toMatchObject({ height: 240, width });
});

test("side overrides preserve other sides and responsive defaults", async () => {
  const group = render(
    <div>
      <Card paddingLeft="space0">Flush left</Card>
      <Card
        padding="space60"
        paddingBottom="space40"
        paddingLeft="space50"
        paddingRight="space30"
        paddingTop="space20"
      >
        All sides
      </Card>
      <Card
        fillHeight
        fillWidth
        height={{ md: "size20" }}
        padding={{ md: "space0" }}
        width={{ md: "size20" }}
      >
        Responsive
      </Card>
    </div>,
  );

  const cards = group.querySelectorAll("article");
  expect(computed(cards.item(0), "padding")).toBe("36px 36px 36px 0px");
  expect(computed(cards.item(1), "padding")).toBe("4px 8px 12px 16px");
  const card = cards.item(2);
  await page.viewport(375, 600);
  expect(computed(card, "padding")).toBe("36px");
  expect(card.getBoundingClientRect().width).toBe(group.clientWidth);
  await page.viewport(1100, 600);
  expect(computed(card, "padding")).toBe("0px");
  expect(card.getBoundingClientRect().width).toBe(192);
  expect(card.getBoundingClientRect().height).toBe(192);
});

test("the article receives attributes and focus events from its link", async () => {
  const ref = createRef<HTMLElement>();
  const focus = vi.fn();

  const card = render(
    <Card
      _focusWithin={{ padding: "space30" }}
      aria-label="Updates"
      borderRadius="borderRadius30"
      className="notice"
      onFocus={focus}
      padding="space0"
      ref={ref}
      style={{ borderRadius: 0 }}
    >
      <a href="#updates">Read updates</a>
    </Card>,
  );

  expect(ref.current).toBe(card);
  expect(card.tagName).toBe("ARTICLE");
  expect(card).toHaveAccessibleName("Updates");
  expect(card).toHaveClass("notice");
  expect(computed(card, "border-radius")).toBe("0px");
  expect(computed(card, "padding")).toBe("0px");
  await userEvent.tab();
  expect(document.activeElement).toBe(card.querySelector("a"));
  expect(focus).toHaveBeenCalledOnce();
  expect(computed(card, "padding")).toBe("8px");
});
