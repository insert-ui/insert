import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render } from "../../../browser-setup/render.ts";
import { Anchor } from "../anchor/index.ts";
import { Button } from "../button/index.ts";
import {
  PageHeader,
  PageHeaderSetting,
  PageHeaderDetails,
  PageHeaderHeading,
  PageHeaderPrefix,
  PageHeaderKeyword,
  PageHeaderMeta,
  PageHeaderActions,
  PageHeaderParagraph,
  PageHeaderSeparator,
  PageHeaderInPageNavigation,
} from "./index.ts";

test.each(["default", "compact"] as const)(
  "%s applies size to the title, prefix, metadata, actions and paragraph",
  (size) => {
    const compact = size === "compact";

    const header = render(
      <PageHeader size={size}>
        <PageHeaderSetting>Billing</PageHeaderSetting>
        <PageHeaderDetails>
          <PageHeaderKeyword>Beta</PageHeaderKeyword>
          <PageHeaderPrefix>AB</PageHeaderPrefix>
          <PageHeaderHeading>Plans</PageHeaderHeading>
          <PageHeaderActions>Add</PageHeaderActions>
          <PageHeaderMeta>Active</PageHeaderMeta>
          <PageHeaderParagraph>Compare prices</PageHeaderParagraph>
        </PageHeaderDetails>
        <PageHeaderSeparator />
      </PageHeader>,
    );

    const [setting, details, separator] = header.children;
    const [keyword, prefix, heading, actions, meta, paragraph] = details!.children;
    expect(computed(setting!, "margin-bottom")).toBe("16px");
    expect(computed(details!, "margin-bottom")).toBe(compact ? "16px" : "48px");
    expect(computed(keyword!, "gap")).toBe("8px");
    expect(computed(prefix!, "margin-inline-end")).toBe(compact ? "8px" : "12px");
    expect(heading!.tagName).toBe("H1");
    expect(computed(heading!, "font-size")).toBe(compact ? "20px" : "32px");
    expect(computed(actions!, "line-height")).toBe(compact ? "28px" : "40px");
    expect(computed(meta!, "margin-top")).toBe(compact ? "2px" : "12px");
    expect(computed(meta!, "column-gap")).toBe(compact ? "12px" : "16px");
    expect(paragraph!.tagName).toBe("P");
    expect(computed(paragraph!, "margin-top")).toBe(compact ? "12px" : "24px");
    expect(computed(paragraph!, "margin-bottom")).toBe("0px");
    expect(computed(separator!, "margin-bottom")).toBe("20px");
  },
);

test.each(["ltr", "rtl"])(
  "actions follow available space on a page and in a panel in %s",
  async (dir) => {
    await page.viewport(1100, 700);

    const content = (
      <PageHeader dir={dir}>
        <PageHeaderDetails>
          <PageHeaderPrefix>AB</PageHeaderPrefix>
          <PageHeaderHeading lang="de">
            Benachrichtigungseinstellungen für internationale Nachrichten
          </PageHeaderHeading>
          <PageHeaderActions>
            <Button variant="secondary">Änderungen speichern</Button>
          </PageHeaderActions>
          <PageHeaderMeta>Version 2</PageHeaderMeta>
        </PageHeaderDetails>
      </PageHeader>
    );

    const layout = render(
      <div>
        <main>{content}</main>
        <aside>{content}</aside>
      </div>,
    );

    for (const width of [320, 800]) {
      for (const parent of layout.children) {
        parent.setAttribute("style", `width:${width}px`);
        const heading = parent.querySelector("h1")!.getBoundingClientRect();
        const button = parent.querySelector("button")!.getBoundingClientRect();
        expect(parent.scrollWidth).toBe(width);

        if (width === 320) {
          expect(button.top).toBeGreaterThanOrEqual(heading.bottom);
        } else if (dir === "rtl") {
          expect(button.right).toBeLessThan(heading.left);
        } else {
          expect(button.left).toBeGreaterThan(heading.right);
        }
      }

      expect(layout.children[0]!.clientHeight).toBe(layout.children[1]!.clientHeight);
    }
  },
);

test("focus stays visible in source order across reflow", async () => {
  await page.viewport(800, 600);

  const header = render(
    <PageHeader>
      <PageHeaderSetting>
        <Anchor href="#home">Home</Anchor>
      </PageHeaderSetting>
      <PageHeaderDetails>
        <PageHeaderHeading>Plans</PageHeaderHeading>
        <PageHeaderActions>
          <Button>Compare</Button>
        </PageHeaderActions>
        <PageHeaderMeta>
          <Anchor href="#help">Help</Anchor>
        </PageHeaderMeta>
      </PageHeaderDetails>
      <PageHeaderInPageNavigation>
        <Anchor href="#usage">Usage</Anchor>
      </PageHeaderInPageNavigation>
    </PageHeader>,
  );

  for (const label of ["Home", "Compare", "Help", "Usage"]) {
    await userEvent.tab();

    if (label === "Compare") {
      await page.viewport(320, 600);
    }

    const focused = header.querySelector(":focus")!;
    expect(focused.textContent).toBe(label);
    await vi.waitFor(() => expect(computed(focused, "box-shadow")).not.toBe("none"));
  }
});

test("heading overrides reach the selected element and preserve the default size below the breakpoint", async () => {
  const ref = createRef<HTMLHeadingElement>();
  const onFocus = vi.fn();

  const title = render(
    <PageHeaderHeading
      aria-label="Details"
      as="h2"
      element="TITLE"
      fontSize={{ md: "fontSize30" }}
      onFocus={onFocus}
      ref={ref}
      tabIndex={-1}
      variant="heading20"
    >
      Plan
    </PageHeaderHeading>,
  );

  expect(title).toBe(ref.current);
  expect(title).toHaveAccessibleName("Details");
  expect(title).toHaveAttribute("data-element", "TITLE");
  expect(title.tagName).toBe("H2");
  ref.current?.focus();
  expect(onFocus).toHaveBeenCalledOnce();
  await page.viewport(320, 600);
  expect(computed(title, "font-size")).toBe("24px");
  await page.viewport(1024, 600);
  expect(computed(title, "font-size")).toBe("14px");
});

test("hidden parts stay out of layout even with explicit display", () => {
  const group = render(
    <div>
      <PageHeader display="flex" hidden />
      <PageHeaderSetting hidden />
      <PageHeaderDetails hidden />
      <PageHeaderPrefix display="flex" hidden />
      <PageHeaderKeyword hidden />
      <PageHeaderHeading hidden />
      <PageHeaderActions hidden />
      <PageHeaderMeta hidden />
      <PageHeaderParagraph display="block" hidden />
      <PageHeaderSeparator display="grid" hidden />
      <PageHeaderInPageNavigation display="flex" hidden />
    </div>,
  );

  for (const part of group.children) {
    expect(computed(part, "display")).toBe("none");
    part.setAttribute("hidden", "Until-Found");
    expect(computed(part, "content-visibility")).toBe("hidden");
  }
});

test("compact overrides keep the base spacing below the breakpoint", async () => {
  await page.viewport(320, 600);

  const header = render(
    <PageHeader size="compact">
      <PageHeaderDetails marginBottom={{ md: "space0" }}>
        <PageHeaderHeading mb={{ md: "space20" }}>Account</PageHeaderHeading>
        <PageHeaderParagraph marginTop={{ md: "space0" }}>Details</PageHeaderParagraph>
        <PageHeaderMeta columnGap={{ md: "space20" }}>Active</PageHeaderMeta>
      </PageHeaderDetails>
    </PageHeader>,
  );

  const details = header.firstElementChild!;
  const meta = details.lastElementChild!;
  const title = details.querySelector("h1")!;
  const description = details.querySelector("p")!;

  expect(computed(title, "margin-bottom")).toBe("0px");
  expect(computed(description, "margin-top")).toBe("12px");
  expect(computed(details, "margin-bottom")).toBe("16px");
  expect(computed(meta, "column-gap")).toBe("12px");
  await page.viewport(1024, 600);
  expect(computed(title, "margin-bottom")).toBe("4px");
  expect(computed(description, "margin-top")).toBe("0px");
  expect(computed(details, "margin-bottom")).toBe("0px");
  expect(computed(meta, "column-gap")).toBe("4px");
});

test("desktop layout overrides preserve the text grid areas and alignment on mobile", async () => {
  await page.viewport(360, 600);

  const heading = createRef<HTMLHeadingElement>();
  const paragraph = createRef<HTMLParagraphElement>();

  render(
    <PageHeader>
      <PageHeaderDetails>
        <PageHeaderPrefix height="sizeIcon100">AB</PageHeaderPrefix>
        <PageHeaderHeading
          alignSelf={{ md: "end" }}
          gridArea={{ md: "paragraph" }}
          overflowWrap={{ md: "normal" }}
          ref={heading}
        >
          Account
        </PageHeaderHeading>
        <PageHeaderParagraph
          gridArea={{ md: "heading" }}
          overflowWrap={{ md: "normal" }}
          ref={paragraph}
        >
          Details
        </PageHeaderParagraph>
      </PageHeaderDetails>
    </PageHeader>,
  );

  const title = heading.current!;
  const description = paragraph.current!;

  expect(computed(title, "align-self")).toBe("center");
  expect(computed(title, "overflow-wrap")).toBe("anywhere");
  expect(computed(description, "overflow-wrap")).toBe("anywhere");
  expect(title.getBoundingClientRect().left).toBeGreaterThan(
    description.getBoundingClientRect().left,
  );
  expect(title.getBoundingClientRect().bottom).toBeLessThanOrEqual(
    description.getBoundingClientRect().top,
  );
  await page.viewport(1024, 600);
  expect(computed(title, "align-self")).toBe("end");
  expect(computed(title, "overflow-wrap")).toBe("normal");
  expect(computed(description, "overflow-wrap")).toBe("normal");
  expect(title.getBoundingClientRect().left).toBeLessThan(description.getBoundingClientRect().left);
  expect(description.getBoundingClientRect().bottom).toBeLessThanOrEqual(
    title.getBoundingClientRect().top,
  );
  expect(computed(title, "font-size")).toBe("32px");
});

test("a header beside a fixed sidebar fills the remaining row without overflow", () => {
  const row = render(
    <div style={{ display: "flex", width: 800 }}>
      <aside style={{ flex: "0 0 200px" }}>Navigation</aside>
      <PageHeader>
        <PageHeaderDetails>
          <PageHeaderHeading>Plans</PageHeaderHeading>
          <PageHeaderActions>
            <Button>Compare</Button>
          </PageHeaderActions>
        </PageHeaderDetails>
      </PageHeader>
    </div>,
  );

  const header = row.lastElementChild!;

  expect(header.clientWidth).toBe(600);
  expect(header.scrollWidth).toBe(header.clientWidth);
  expect(row.scrollWidth).toBe(row.clientWidth);
});

test.each(["ltr", "rtl"])("inline margins fit inside block and flex parents in %s", (dir) => {
  const content = (
    <PageHeader marginInline="space40">
      <PageHeaderDetails>
        <PageHeaderHeading>Plans</PageHeaderHeading>
        <PageHeaderActions>
          <Button>Compare</Button>
        </PageHeaderActions>
      </PageHeaderDetails>
    </PageHeader>
  );

  const layout = render(
    <div dir={dir}>
      <div style={{ width: 400 }}>{content}</div>
      <div style={{ display: "flex", width: 800 }}>
        <aside style={{ flex: "0 0 200px" }}>Navigation</aside>
        {content}
      </div>
    </div>,
  );

  for (const parent of layout.children) {
    const header = parent.lastElementChild!;
    const sidebar = parent.querySelector("aside");
    const bounds = parent.getBoundingClientRect();
    const rect = header.getBoundingClientRect();

    expect(rect.left - bounds.left).toBe(sidebar && dir === "ltr" ? 212 : 12);
    expect(bounds.right - rect.right).toBe(sidebar && dir === "rtl" ? 212 : 12);
    expect(header.scrollWidth).toBe(header.clientWidth);
  }
});

test("a desktop width override keeps the available width on mobile", async () => {
  await page.viewport(360, 600);

  const parent = render(
    <div style={{ width: 320 }}>
      <PageHeader marginInline="space40" width={{ md: "size20" }}>
        <PageHeaderDetails>
          <PageHeaderHeading>Plans</PageHeaderHeading>
        </PageHeaderDetails>
      </PageHeader>
    </div>,
  );

  const header = parent.firstElementChild!;

  expect(header.clientWidth).toBe(296);
  await page.viewport(1024, 600);
  expect(header.clientWidth).toBe(192);
});
