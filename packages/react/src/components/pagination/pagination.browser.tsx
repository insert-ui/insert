import { createRef, useState } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { lightTheme as theme } from "../../tokens/index.ts";
import {
  Pagination,
  PaginationArrow,
  PaginationItems,
  PaginationLabel,
  PaginationNumber,
  PaginationNumbers,
  PaginationEllipsis,
} from "./index.ts";

test("keyboard navigation skips the unavailable page and keeps page order", async () => {
  const click = vi.fn();
  const focus = vi.fn();
  const ref = createRef<HTMLButtonElement>();

  const nav = render(
    <Pagination label="Messages">
      <PaginationItems>
        <PaginationArrow disabled label="Previous page" variant="back" />
        <PaginationNumbers pageLabel="1–10 of 90">
          <PaginationNumber isCurrent label="Page 1">
            1
          </PaginationNumber>
          <PaginationEllipsis label="Pages 2 through 8" />
          <PaginationNumber label="Page 9" onClick={click}>
            9
          </PaginationNumber>
        </PaginationNumbers>
        <PaginationArrow
          label="Next page"
          onClick={click}
          onFocus={focus}
          ref={ref}
          variant="forward"
          visibleLabel="Next"
        />
      </PaginationItems>
    </Pagination>,
  );

  await expect.element(page.getByRole("navigation", { name: "Messages" })).toBeVisible();
  expect(nav.querySelectorAll("ul > li")).toHaveLength(6);
  await expect.element(page.getByRole("img", { name: "Pages 2 through 8" })).toBeVisible();
  await expect.element(page.getByText("1–10 of 90")).toBeVisible();
  const previous = nav.querySelector("button")!;
  expect(previous.disabled).toBe(true);
  expect(computed(previous, "visibility")).toBe("hidden");
  expect(previous.offsetWidth).toBeGreaterThan(0);
  await userEvent.tab();
  const current = page.getByRole("button", { name: "Page 1" });
  await expect.element(current).toHaveFocus();
  await expect.element(current).toHaveAttribute("aria-current", "true");
  await userEvent.tab();
  await userEvent.keyboard("[Space]");
  expect(click).toHaveBeenCalledOnce();
  await userEvent.tab();
  const next = page.getByRole("button", { name: "Next page" });
  await expect.element(next).toHaveFocus();
  expect(focus).toHaveBeenCalledOnce();
  expect(ref.current).toBe(next.element());
  await expect.poll(() => computed(next.element(), "box-shadow")).not.toBe("none");
  await userEvent.keyboard("{Enter}");
  expect(click).toHaveBeenCalledTimes(2);
});

test("links mirror their icons and positions in RTL without reversing tab order", async () => {
  const ref = createRef<HTMLAnchorElement>();

  const nav = render(
    <Pagination dir="rtl" label="Results">
      <PaginationItems>
        <PaginationArrow as="a" href="?page=1" label="Previous" ref={ref} variant="back" />
        <PaginationNumbers>
          <PaginationNumber as="a" href="?page=2" isCurrent label="Page 2">
            2
          </PaginationNumber>
        </PaginationNumbers>
        <PaginationArrow as="a" href="?page=3" label="Next" variant="forward" />
      </PaginationItems>
    </Pagination>,
  );

  const previous = page.getByRole("link", { name: "Previous" });
  const next = page.getByRole("link", { name: "Next" });
  expect(ref.current).toBe(previous.element());
  expect(previous.element().getBoundingClientRect().x).toBeGreaterThan(
    next.element().getBoundingClientRect().x,
  );
  expect(
    computed(
      nav.querySelector('[data-paste-element="PAGINATION_ARROW_ICON_WRAPPER"]')!,
      "transform",
    ),
  ).toBe("matrix(-1, 0, 0, 1, 0, 0)");
  await userEvent.tab();
  await expect.element(previous).toHaveFocus();
  await userEvent.tab();
  await expect.element(page.getByRole("link", { name: "Page 2" })).toHaveFocus();
  await userEvent.tab();
  await expect.element(next).toHaveFocus();
  await expect.element(next).toHaveAttribute("href", "?page=3");
});

test("hidden removes lists, labels and controls from layout", () => {
  const nav = render(
    <Pagination label="Results">
      <PaginationItems hidden>
        <PaginationLabel>Hidden</PaginationLabel>
      </PaginationItems>
      <PaginationNumbers hidden pageLabel="Page 1">
        <PaginationNumber label="One">1</PaginationNumber>
      </PaginationNumbers>
      <PaginationArrow hidden label="Next" variant="forward" />
      <PaginationNumber hidden label="One">
        1
      </PaginationNumber>
      <PaginationEllipsis hidden label="More" />
    </Pagination>,
  );

  expect(nav.getBoundingClientRect().height).toBe(0);
});

test("numbers wrap and style overrides reach the public parts", async () => {
  const nav = render(
    <Pagination className="pages" label="Pages" padding="space20" style={{ width: 120 }}>
      <PaginationItems columnGap="space10">
        <PaginationArrow
          borderRadius="borderRadius0"
          isFocused
          isHovered
          label="Back"
          variant="back"
        />
        <PaginationNumbers element="PAGES" paddingInline="space0">
          {[1, 2, 3, 4, 5].map((n) => (
            <PaginationNumber
              _hover={{ color: "colorTextError" }}
              color="colorText"
              isCurrent={n === 1}
              key={n}
              label={String(n)}
            >
              {n}
            </PaginationNumber>
          ))}
          <PaginationEllipsis fontWeight="fontWeightBold" label="More" />
        </PaginationNumbers>
        <PaginationLabel textAlign="start">Page 1</PaginationLabel>
      </PaginationItems>
    </Pagination>,
  );

  expect(nav.className).toContain("pages");
  expect(nav.scrollWidth).toBeLessThanOrEqual(nav.clientWidth);
  expect(computed(nav, "padding-top")).toBe(resolve("padding-top", theme.spacings.space20));
  expect(computed(nav.querySelector("ul")!, "column-gap")).toBe(
    resolve("column-gap", theme.spacings.space10),
  );
  expect(computed(nav.querySelector("button")!, "border-radius")).toBe("0px");
  expect(computed(nav.querySelector('[data-paste-element="PAGES"]')!, "padding-left")).toBe("0px");
  expect(computed(page.getByText("Page 1").element(), "text-align")).toBe("start");
  expect(computed(page.getByRole("img").element(), "font-weight")).toBe(
    resolve("font-weight", theme.fontWeights.fontWeightBold),
  );
  const first = page.getByRole("button", { name: "1" });
  expect(first.element().getBoundingClientRect().y).toBeLessThan(
    page.getByText("5").element().getBoundingClientRect().y,
  );
  expect(computed(first.element(), "color")).toBe(resolve("color", theme.textColors.colorText));
  await first.hover();
  await expect
    .poll(() => computed(first.element(), "color"))
    .toBe(resolve("color", theme.textColors.colorTextError));
});

test("disabled links reserve space and cannot receive keyboard focus", async () => {
  const link = createRef<HTMLAnchorElement>();
  render(
    <Pagination label="Events">
      <PaginationItems>
        <PaginationArrow
          as="a"
          disabled
          href="?page=1"
          label="Previous"
          ref={link}
          variant="back"
        />
        <PaginationArrow as="a" href="?page=2" label="Next" variant="forward" />
      </PaginationItems>
    </Pagination>,
  );
  expect(link.current?.hasAttribute("href")).toBe(false);
  expect(link.current?.offsetWidth).toBeGreaterThan(0);
  await userEvent.tab();
  await expect.element(page.getByRole("link", { name: "Next" })).toHaveFocus();
});

test("hover and focus update the arrow frame without losing consumer events", async () => {
  const enter = vi.fn();
  const leave = vi.fn();

  const control = render(
    <PaginationArrow
      element="OLDER"
      label="Older"
      onMouseEnter={enter}
      onMouseLeave={leave}
      variant="forward"
      visibleLabel="Older"
    />,
  );

  const frame = control.querySelector('[data-paste-element="OLDER_ICON_WRAPPER"]')!;
  const shadow = computed(frame, "box-shadow");
  expect(shadow).toBe(resolve("box-shadow", theme.boxShadows.shadowBorderWeak));
  const arrow = page.getByRole("button", { name: "Older" });
  await arrow.hover();
  expect(enter).toHaveBeenCalledOnce();
  expect(computed(frame, "box-shadow")).toBe(
    resolve("box-shadow", theme.boxShadows.shadowBorderPrimary),
  );
  await userEvent.tab();
  await expect.element(arrow).toHaveFocus();
  expect(computed(frame, "box-shadow")).toBe(shadow);
  await userEvent.unhover(arrow);
  expect(leave).toHaveBeenCalledOnce();
});

function TwoPages() {
  const [last, setLast] = useState(false);

  return (
    <>
      <button onClick={() => setLast(true)} type="button">
        Jump
      </button>
      <Pagination label="Log">
        <PaginationItems>
          <PaginationArrow
            disabled={!last}
            label="Previous"
            onClick={() => setLast(false)}
            variant="back"
          />
          <PaginationLabel>{last ? "Page 2" : "Page 1"}</PaginationLabel>
          <PaginationArrow
            disabled={last}
            label="Next"
            onClick={() => setLast(true)}
            variant="forward"
          />
        </PaginationItems>
      </Pagination>
    </>
  );
}

test("reaching either end keeps keyboard focus in the same navigation", async () => {
  render(<TwoPages />);
  await userEvent.tab();
  await userEvent.tab();
  const next = page.getByRole("button", { name: "Next" });
  const previous = page.getByRole("button", { name: "Previous" });
  await expect.element(next).toHaveFocus();
  await userEvent.keyboard("{Enter}");
  await expect.element(previous).toHaveFocus();
  await userEvent.keyboard("[Space]");
  await expect.element(next).toHaveFocus();
  await userEvent.tab({ shift: true });
  await userEvent.keyboard("{Enter}");
  await expect.element(page.getByRole("button", { name: "Jump" })).toHaveFocus();
});

test("hidden labels and numbers leave only one gap between visible controls", () => {
  const nav = render(
    <Pagination label="Results">
      <PaginationItems>
        <PaginationArrow label="Back" variant="back" />
        <PaginationLabel hidden>Page 2</PaginationLabel>
        <PaginationArrow label="Next" variant="forward" />
      </PaginationItems>
      <PaginationNumbers>
        <PaginationNumber label="First">1</PaginationNumber>
        <PaginationNumber hidden label="Second">
          2
        </PaginationNumber>
        <PaginationNumber label="Third">3</PaginationNumber>
      </PaginationNumbers>
    </Pagination>,
  );

  for (const list of nav.querySelectorAll("ul")) {
    const first = list.querySelector("button")!;
    const last = list.querySelector("li:last-child button")!;
    expect(last.getBoundingClientRect().left - first.getBoundingClientRect().right).toBe(
      Number.parseFloat(computed(list, "column-gap")),
    );
  }
});

test("the range and list slot follow responsive number visibility", async () => {
  const nav = render(
    <Pagination label="Orders">
      <PaginationItems>
        <PaginationArrow label="Back" variant="back" />
        <PaginationNumbers display={["none", "inline-flex"]} pageLabel="Page 2 of 3">
          <PaginationNumber label="Two">2</PaginationNumber>
        </PaginationNumbers>
        <PaginationArrow label="Next" variant="forward" />
      </PaginationItems>
    </Pagination>,
  );

  const label = page.getByText("Page 2 of 3");
  const item = nav.querySelector("li:nth-child(2)")!;
  await page.viewport(399, 600);
  await expect.element(label).not.toBeVisible();
  expect(item.getClientRects()).toHaveLength(0);
  await page.viewport(700, 600);
  await expect.element(label).toBeVisible();
  expect(item.getClientRects()).toHaveLength(1);
});

test("standalone page labels stay hidden with their number list", () => {
  const nav = render(
    <Pagination label="Results">
      <PaginationNumbers display="none" pageLabel="First">
        <PaginationNumber label="One">1</PaginationNumber>
      </PaginationNumbers>
      <PaginationNumbers display="flex" hidden pageLabel="Second">
        <PaginationNumber label="Two">2</PaginationNumber>
      </PaginationNumbers>
    </Pagination>,
  );

  expect(nav.getBoundingClientRect().height).toBe(0);
});

function textCenter(element: Element): number {
  const range = document.createRange();
  range.selectNodeContents(element);
  const { left, right } = range.getBoundingClientRect();

  return (left + right) / 2;
}

test.each(["ltr", "rtl"] as const)(
  "responsive page labels center under their numbers in %s",
  async (dir) => {
    const numbers = (
      <PaginationNumbers display={["none", "inline-flex"]} pageLabel="Page 2 of 3">
        <PaginationNumber label="One">1</PaginationNumber>
        <PaginationNumber isCurrent label="Two">
          2
        </PaginationNumber>
        <PaginationNumber label="Three">3</PaginationNumber>
      </PaginationNumbers>
    );

    const nav = render(
      <Pagination dir={dir} label="Orders">
        {numbers}
        <PaginationItems>
          <PaginationArrow label="Previous" variant="back" />
          {numbers}
          <PaginationArrow label="Next" variant="forward" />
        </PaginationItems>
      </Pagination>,
    );

    const labels = nav.querySelectorAll('[data-paste-element="PAGINATION_LABEL"]');
    const pages = nav.querySelectorAll('[aria-current="true"]');
    await page.viewport(399, 600);

    for (const element of [...labels, ...pages]) {
      expect(element.getClientRects()).toHaveLength(0);
    }

    await page.viewport(700, 600);

    for (const i of [0, 1]) {
      const label = labels.item(i);
      const number = pages.item(i);
      expect(label.getBoundingClientRect().top).toBeGreaterThanOrEqual(
        number.getBoundingClientRect().bottom,
      );
      expect(Math.abs(textCenter(label) - textCenter(number))).toBeLessThan(1);
    }

    expect(nav.querySelector("ul > li > ul")!.getBoundingClientRect().width).toBeLessThan(
      nav.clientWidth,
    );
  },
);
