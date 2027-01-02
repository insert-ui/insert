import { createRef, useState } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render } from "../../../browser-setup/render.ts";
import { InPageNavigation, InPageNavigationItem } from "./index.ts";

test("Tab reaches each visible link and Enter follows the destination", async () => {
  const nav = createRef<HTMLElement>();
  const link = createRef<HTMLAnchorElement>();
  const click = vi.fn();
  render(
    <>
      <InPageNavigation aria-label="Hidden" display="flex" hidden>
        <InPageNavigationItem href="#other">Other</InPageNavigationItem>
      </InPageNavigation>
      <InPageNavigation
        aria-label="Settings"
        element="SETTINGS"
        hideBottomBorder
        marginBottom="space0"
        ref={nav}
      >
        <InPageNavigationItem currentPage href="#home">
          Home
        </InPageNavigationItem>
        <InPageNavigationItem display="flex" hidden href="#secret">
          Secret
        </InPageNavigationItem>
        <InPageNavigationItem
          element="PAGE"
          href="#privacy"
          onClick={click}
          ref={link}
          title="Privacy settings"
        >
          Privacy
        </InPageNavigationItem>
        <InPageNavigationItem href="https://example.org">Help</InPageNavigationItem>
      </InPageNavigation>
    </>,
  );
  const landmark = page.getByRole("navigation", { name: "Settings" }).element();
  expect(nav.current).toBe(landmark);
  expect(landmark.getAttribute("data-element")).toBe("SETTINGS");
  expect(computed(landmark, "margin-bottom")).toBe("0px");
  expect(computed(page.getByRole("list").element(), "border-bottom-style")).toBe("none");
  await expect.element(page.getByText("Secret")).not.toBeVisible();
  await expect.element(page.getByText("Other")).not.toBeVisible();
  const home = page.getByRole("link", { name: "Home" });
  const privacy = page.getByRole("link", { name: "Privacy" });
  expect(link.current).toBe(privacy.element());
  await expect.element(privacy).toHaveAttribute("title", "Privacy settings");
  await expect.element(privacy).toHaveAttribute("data-element", "PAGE_ANCHOR");
  await expect.element(home).toHaveAttribute("aria-current", "page");
  await expect.element(privacy).not.toHaveAttribute("aria-current");
  await expect
    .element(page.getByRole("link", { name: "Help" }))
    .toHaveAttribute("rel", "noreferrer noopener");
  await userEvent.keyboard("{Tab}{ArrowRight}");
  await expect.element(home).toHaveFocus();
  await userEvent.keyboard("{Tab}{Enter}");
  await expect.element(privacy).toHaveFocus();
  expect(click).toHaveBeenCalledOnce();
  expect(location.hash).toBe("#privacy");
  history.replaceState(null, "", location.pathname + location.search);
});

test.each(["default", "fullWidth", "inverse", "inverse_fullWidth"] as const)(
  "%s styles, focus and overrides",
  async (variant) => {
    const root = render(
      <InPageNavigation aria-label="Files" style={{ width: 360 }} variant={variant}>
        <InPageNavigationItem currentPage href="#one">
          One
        </InPageNavigationItem>
        <InPageNavigationItem
          _hover={{ textDecoration: "underline" }}
          className="page"
          fontWeight={["fontWeightBold", null]}
          href="#two"
        >
          Longer name
        </InPageNavigationItem>
      </InPageNavigation>,
    );

    const first = page.getByText("One").element();
    const second = page.getByText("Longer name").element();
    expect(computed(first, "color")).not.toBe(computed(second, "color"));
    expect(computed(first, "border-bottom-color")).not.toBe(
      computed(second, "border-bottom-color"),
    );
    expect(computed(first, "border-bottom-style")).toBe("solid");
    expect(computed(root, "margin-bottom")).not.toBe("0px");
    expect(computed(page.getByRole("list").element(), "border-bottom-style")).toBe("solid");
    expect(first.clientWidth === second.clientWidth).toBe(variant.endsWith("fullWidth"));
    expect(second.classList.contains("page")).toBe(true);
    expect(computed(second, "font-weight")).toBe("700");
    await userEvent.keyboard("{Tab}");
    expect(computed(first, "box-shadow")).not.toBe("none");
    await page.getByText("Longer name").hover();
    expect(computed(second, "text-decoration-line")).toBe("underline");
  },
);

test.each(["default", "fullWidth", "inverse", "inverse_fullWidth"] as const)(
  "vertical %s wraps labels and marks the inline start",
  (variant) => {
    const root = render(
      <InPageNavigation
        aria-label="Files"
        dir="rtl"
        orientation="vertical"
        style={{ width: 125 }}
        variant={variant}
      >
        <InPageNavigationItem currentPage href="#one">
          One
        </InPageNavigationItem>
        <InPageNavigationItem href="#two" paddingY="space50">
          Programmable Wireless
        </InPageNavigationItem>
      </InPageNavigation>,
    );

    const first = page.getByText("One").element();
    const second = page.getByText("Programmable Wireless").element();
    expect(computed(first, "border-right-style")).toBe("solid");
    expect(computed(first, "padding-top")).not.toBe(computed(second, "padding-top"));
    expect(second.clientHeight).toBeGreaterThan(first.clientHeight);
    expect(second.getBoundingClientRect().top).toBeGreaterThan(
      first.getBoundingClientRect().bottom,
    );
    expect(root.scrollWidth).toBe(root.clientWidth);
    expect(root.querySelector("button")).toBeNull();
  },
);

const names = ["Home", "Files", "Settings", "Users", "Downloads", "Messages", "History"];

function Pages({ dir }: { dir: string }) {
  const [current, setCurrent] = useState("History");

  return (
    <>
      <InPageNavigation aria-label="Pages" dir={dir} style={{ width: 230 }}>
        {names.map((name) => (
          <InPageNavigationItem currentPage={name === current} href={`#${name}`} key={name}>
            {name}
          </InPageNavigationItem>
        ))}
      </InPageNavigation>
      <button onClick={() => setCurrent("Downloads")} type="button">
        Change page
      </button>
    </>
  );
}

function expectVisibleLink(row: Element, name: string) {
  const link = page.getByText(name).element().getBoundingClientRect();
  const bounds = row.getBoundingClientRect();
  expect(link.left).toBeGreaterThanOrEqual(bounds.left - 1);
  expect(link.right).toBeLessThanOrEqual(bounds.right + 1);
}

test.each(["ltr", "rtl"])(
  "resizing restores the current link after scroll clamping in %s",
  async (dir) => {
    const root = render(<Pages dir={dir} />);
    const row = page.getByRole("list").element().parentElement!;

    await vi.waitFor(() => expectVisibleLink(row, "History"));
    root.setAttribute("style", "width:1200px");
    await vi.waitFor(() => expect(root.querySelector("button")).toBeNull());
    expect(row.scrollLeft).toBe(0);
    root.setAttribute("style", "width:230px");
    await vi.waitFor(() => expectVisibleLink(row, "History"));
    root.setAttribute("style", "width:350px");
    await vi.waitFor(() => expect(row.clientWidth).toBeGreaterThan(230));
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    root.setAttribute("style", "width:230px");
    await vi.waitFor(() => expectVisibleLink(row, "History"));
  },
);

test.each(["ltr", "rtl"])("native scrolling, current page and manual resize in %s", async (dir) => {
  const root = render(<Pages dir={dir} />);
  const row = page.getByRole("list").element().parentElement!;

  await vi.waitFor(() => expectVisibleLink(row, "History"));
  expect(computed(row, "scroll-padding-inline-start")).not.toBe("auto");
  const back = root.querySelectorAll("button")[dir === "rtl" ? 1 : 0]!;
  await vi.waitFor(() => expect(computed(back, "visibility")).toBe("visible"));
  back.click();
  await vi.waitFor(() =>
    expect(Math.abs(row.scrollLeft)).toBeLessThan(row.scrollWidth - row.clientWidth - 10),
  );
  row.scrollLeft = 0;
  await vi.waitFor(() => expect(computed(back, "visibility")).toBe("hidden"));
  root.setAttribute("style", "width:210px");
  await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  expect(row.scrollLeft).toBe(0);
  await page.getByText("Change page").click();
  await vi.waitFor(() => expectVisibleLink(row, "Downloads"));
  await userEvent.keyboard("{Shift>}{Tab}{/Shift}");
  await expect.element(page.getByText("History")).toHaveFocus();
  await vi.waitFor(() => expectVisibleLink(row, "History"));
  root.setAttribute("style", "width:1200px");
  await vi.waitFor(() => expect(root.querySelector("button")).toBeNull());
});
