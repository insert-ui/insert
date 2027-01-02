import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { lightTheme } from "../../tokens/index.ts";
import { Truncate } from "../truncate/index.ts";
import { DisplayPill, DisplayPillGroup } from "./index.ts";

const { backgroundColors, boxShadows, spacings, textColors } = lightTheme;

test("only links take a tab stop and Enter follows the focused link", async () => {
  const list = createRef<HTMLUListElement>();
  const link = createRef<HTMLAnchorElement>();
  const label = createRef<HTMLDivElement>();
  const focus = vi.fn();
  const blur = vi.fn();
  const click = vi.fn();
  render(
    <DisplayPillGroup aria-label="Sports" ref={list}>
      <DisplayPill ref={label}>Football</DisplayPill>
      <DisplayPill
        aria-current="page"
        href="#tennis"
        onBlur={blur}
        onClick={click}
        onFocus={focus}
        ref={link}
      >
        Tennis
      </DisplayPill>
      <DisplayPill href="">Basketball</DisplayPill>
      <DisplayPill href="https://example.com">Soccer</DisplayPill>
    </DisplayPillGroup>,
  );

  const group = page.getByRole("list", { name: "Sports" });
  expect(group.element()).toBe(list.current);
  expect(list.current?.tagName).toBe("UL");
  expect(group.getByRole("listitem").elements()).toHaveLength(4);
  expect(label.current?.tagName).toBe("DIV");
  expect(group.getByText("Basketball").element().hasAttribute("href")).toBe(false);
  expect(computed(label.current!, "cursor")).toBe("default");
  const tennis = group.getByRole("link", { name: "Tennis" });
  expect(tennis.element()).toBe(link.current);
  expect(link.current?.getAttribute("aria-current")).toBe("page");
  expect(link.current?.hasAttribute("target")).toBe(false);
  expect(link.current?.hasAttribute("rel")).toBe(false);
  await userEvent.unhover(tennis);
  await userEvent.tab();
  await expect.element(tennis).toHaveFocus();
  expect(focus).toHaveBeenCalledOnce();
  expect(computed(tennis.element(), "box-shadow")).toBe(
    resolve("box-shadow", boxShadows.shadowFocus),
  );
  await userEvent.keyboard("{Enter}");
  await expect.poll(() => location.hash).toBe("#tennis");
  expect(click).toHaveBeenCalledOnce();
  await userEvent.tab();
  expect(blur).toHaveBeenCalledOnce();
  const soccer = group.getByRole("link", { name: "Soccer" });
  await expect.element(soccer).toHaveFocus();
  expect(soccer.element().getAttribute("target")).toBe("_blank");
  expect(soccer.element().getAttribute("rel")).toBe("noreferrer noopener");
});

test.each([
  { props: { target: "_self" }, rel: "noreferrer noopener", target: "_self" },
  { props: { rel: "nofollow" }, rel: "nofollow", target: "_blank" },
  { props: { rel: "nofollow", target: "_self" }, rel: "nofollow", target: "_self" },
])("external links respect $props and default omitted attributes", ({ props, rel, target }) => {
  render(
    <DisplayPillGroup aria-label="Sports">
      <DisplayPill href="https://example.com" {...props}>
        Soccer
      </DisplayPill>
    </DisplayPillGroup>,
  );

  const link = page.getByRole("link", { name: "Soccer" }).element();
  expect(link.getAttribute("target")).toBe(target);
  expect(link.getAttribute("rel")).toBe(rel);
});

test("link hover and consumer styles keep their own defaults", async () => {
  const group = render(
    <DisplayPillGroup aria-label="Products" element="PRODUCTS" gap={["space30", "space40"]}>
      <DisplayPill href="/chat">Chat</DisplayPill>
      <DisplayPill
        backgroundColor="colorBackgroundNew"
        className="voice"
        element="VOICE"
        style={{ letterSpacing: "2px" }}
      >
        Voice
      </DisplayPill>
      <DisplayPill _hover={{ color: "colorTextError" }} href="/verify">
        Verify
      </DisplayPill>
    </DisplayPillGroup>,
  );

  expect(group.getAttribute("data-paste-element")).toBe("PRODUCTS");
  expect(computed(group, "column-gap")).toBe(resolve("column-gap", spacings.space40));
  const voice = group.querySelector(".voice")!;
  expect(voice.getAttribute("data-paste-element")).toBe("VOICE");
  expect(computed(voice, "background-color")).toBe(
    resolve("background-color", backgroundColors.colorBackgroundNew),
  );
  expect(computed(voice, "letter-spacing")).toBe("2px");
  const link = group.querySelector("a")!;
  await userEvent.unhover(link);
  expect(computed(link, "background-color")).toBe(
    resolve("background-color", backgroundColors.colorBackgroundWeak),
  );
  expect(computed(link, "color")).toBe(resolve("color", textColors.colorTextWeak));
  expect(computed(link, "box-shadow")).toBe(resolve("box-shadow", boxShadows.shadowBorderWeaker));
  await userEvent.hover(link);
  expect(computed(link, "background-color")).toBe(
    resolve("background-color", backgroundColors.colorBackground),
  );
  expect(computed(link, "box-shadow")).toBe(resolve("box-shadow", boxShadows.shadowBorder));
  const verify = page.getByRole("link", { name: "Verify" });
  await userEvent.hover(verify);
  expect(computed(verify.element(), "color")).toBe(resolve("color", textColors.colorTextError));
});

test.each(["ltr", "rtl"])("pills wrap with equal gaps and contain long names in %s", (dir) => {
  const name = "EngagementIntelligencePlatformWithAVeryLongName";

  const group = render(
    <DisplayPillGroup aria-label="Products" dir={dir} style={{ width: 160 }}>
      <DisplayPill>SMS</DisplayPill>
      <DisplayPill>MMS</DisplayPill>
      <DisplayPill>{name}</DisplayPill>
      <DisplayPill href="#details">
        <Truncate title={name}>{name}</Truncate>
      </DisplayPill>
    </DisplayPillGroup>,
  );

  const [first, second, third] = Array.from(group.children, (item) => item.getBoundingClientRect());
  const gap = Number.parseFloat(resolve("column-gap", spacings.space20));
  expect(dir === "rtl" ? first!.left - second!.right : second!.left - first!.right).toBeCloseTo(
    gap,
  );
  expect(third!.top - first!.bottom).toBeCloseTo(gap);
  expect(group.scrollWidth).toBeLessThanOrEqual(group.clientWidth);
  const line = group.querySelector("[title]")!;
  expect(line.scrollWidth).toBeGreaterThan(line.clientWidth);
});

test("hidden groups and pills take no space even with display overrides", () => {
  const group = render(
    <DisplayPillGroup aria-label="Products" display="grid" hidden>
      <DisplayPill display="flex" hidden>
        SMS
      </DisplayPill>
      <DisplayPill display="block" hidden href="/chat">
        Chat
      </DisplayPill>
    </DisplayPillGroup>,
  );

  expect(computed(group, "display")).toBe("none");
  group.removeAttribute("hidden");
  expect(computed(group, "display")).toBe("grid");

  for (const item of group.children) {
    const pill = item.firstElementChild!;
    expect(computed(item, "display")).toBe("none");
    expect(computed(pill, "display")).toBe("none");
    pill.setAttribute("hidden", "until-found");
    expect(computed(pill, "content-visibility")).toBe("hidden");
    expect(item.clientWidth).toBeGreaterThan(0);
  }
});

test("only visible list items contribute gaps across breakpoints", async () => {
  await page.viewport(375, 600);

  const group = render(
    <DisplayPillGroup aria-label="Products">
      <DisplayPill>Voice</DisplayPill>
      <DisplayPill style={{ display: "none" }}>Email</DisplayPill>
      <DisplayPill display="none">Studio</DisplayPill>
      <DisplayPill display="none" href="/verify">
        Verify
      </DisplayPill>
      <DisplayPill display={{ base: "none", md: "flex" }}>SMS</DisplayPill>
      <DisplayPill display={{ base: "none", md: "flex" }} href="/mms">
        MMS
      </DisplayPill>
      <DisplayPill href="/chat">Chat</DisplayPill>
    </DisplayPillGroup>,
  );

  const items = page.getByRole("listitem");
  const gap = Number.parseFloat(resolve("column-gap", spacings.space20));

  expect(items.elements()).toHaveLength(2);
  expect(
    group.lastElementChild!.getBoundingClientRect().left -
      group.firstElementChild!.getBoundingClientRect().right,
  ).toBeCloseTo(gap);
  await page.viewport(1024, 600);
  expect(items.elements()).toHaveLength(4);
  await expect.element(page.getByText("SMS")).toBeVisible();
  await expect.element(page.getByRole("link", { name: "MMS" })).toBeVisible();
});

test("native hidden wins over inline display without losing other styles", () => {
  const group = render(
    <DisplayPillGroup
      aria-label="Products"
      hidden
      style={{ display: "flex", letterSpacing: "2px" }}
    >
      <DisplayPill hidden style={{ display: "flex" }}>
        Voice
      </DisplayPill>
      <DisplayPill hidden href="/chat" style={{ display: "block" }}>
        Chat
      </DisplayPill>
    </DisplayPillGroup>,
  );

  expect(computed(group, "display")).toBe("none");
  expect(group.clientHeight).toBe(0);
  group.setAttribute("hidden", "until-found");
  expect(computed(group, "display")).toBe("flex");
  expect(computed(group, "content-visibility")).toBe("hidden");
  group.removeAttribute("hidden");
  expect(computed(group, "letter-spacing")).toBe("2px");

  for (const item of group.children) {
    const pill = item.firstElementChild!;
    expect(computed(item, "display")).toBe("none");
    expect(computed(pill, "display")).toBe("none");
    pill.removeAttribute("hidden");
    expect(item.clientHeight).toBeGreaterThan(0);
  }
});

test("inline pills keep separate list rows when a block group expands", async () => {
  await page.viewport(375, 600);

  const group = render(
    <DisplayPillGroup aria-label="Products" display="block">
      <DisplayPill display="inline-flex">SMS</DisplayPill>
      <DisplayPill href="/chat" style={{ display: "inline-flex" }}>
        Chat
      </DisplayPill>
      <DisplayPill display={{ base: "none", md: "inline-flex" }}>Voice</DisplayPill>
      <DisplayPill display={["none", null, "inline-flex"]} href="/mms">
        MMS
      </DisplayPill>
    </DisplayPillGroup>,
  );

  const items = page.getByRole("listitem");
  expect(items.elements()).toHaveLength(2);
  await page.viewport(1024, 600);
  expect(items.elements()).toHaveLength(4);

  for (const item of group.children) {
    expect(computed(item.firstElementChild!, "display")).toBe("inline-flex");
    expect(computed(item, "display")).toBe("list-item");

    if (item.previousElementSibling) {
      expect(item.getBoundingClientRect().top).toBeGreaterThanOrEqual(
        item.previousElementSibling.getBoundingClientRect().bottom,
      );
    }
  }
});

test("group hover hides a pill and its gap until the pointer leaves", async () => {
  const group = render(
    <section aria-label="Choices" role="group">
      <DisplayPillGroup aria-label="Sports">
        <DisplayPill>First</DisplayPill>
        <DisplayPill display={{ _groupHover: "none", base: "flex" }} href="/middle">
          Middle
        </DisplayPill>
        <DisplayPill>Last</DisplayPill>
      </DisplayPillGroup>
    </section>,
  );

  const first = page.getByText("First");
  const last = page.getByText("Last");
  const middle = page.getByRole("link", { name: "Middle" });
  await userEvent.unhover(group);
  await expect.element(middle).toBeVisible();
  const start = last.element().getBoundingClientRect().left;
  await userEvent.hover(first);
  await expect.element(middle).not.toBeInTheDocument();
  expect(page.getByRole("listitem").elements()).toHaveLength(2);
  expect(
    last.element().getBoundingClientRect().left - first.element().getBoundingClientRect().right,
  ).toBeCloseTo(Number.parseFloat(resolve("column-gap", spacings.space20)));
  await userEvent.unhover(group);
  await expect.element(middle).toBeVisible();
  expect(last.element().getBoundingClientRect().left).toBeCloseTo(start);
});

test("group hover follows responsive display values across breakpoints", async () => {
  await page.viewport(375, 600);

  const group = render(
    <section aria-label="Choices" role="group">
      <DisplayPillGroup aria-label="Sports">
        <DisplayPill>First</DisplayPill>
        <DisplayPill _groupHover={{ display: { base: "none", md: "flex" } }}>Middle</DisplayPill>
        <DisplayPill _groupHover={{ display: ["none", null, "inline-flex"] }} href="/more">
          More
        </DisplayPill>
        <DisplayPill>Last</DisplayPill>
      </DisplayPillGroup>
    </section>,
  );

  const first = page.getByText("First");
  const last = page.getByText("Last");
  const items = page.getByRole("listitem");
  await userEvent.hover(first);
  expect(items.elements()).toHaveLength(2);
  expect(
    last.element().getBoundingClientRect().left - first.element().getBoundingClientRect().right,
  ).toBeCloseTo(Number.parseFloat(resolve("column-gap", spacings.space20)));
  await page.viewport(1024, 600);
  expect(items.elements()).toHaveLength(4);
  await expect.element(page.getByRole("link", { name: "More" })).toBeVisible();
  await page.viewport(375, 600);
  expect(items.elements()).toHaveLength(2);
  await userEvent.unhover(group);
  expect(items.elements()).toHaveLength(4);
});
