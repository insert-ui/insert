import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { MediaBody, MediaFigure, MediaObject } from "./index.ts";

test("default spans align at the top with no gap", () => {
  const row = render(
    <MediaObject as={undefined}>
      <MediaFigure as={undefined} style={{ height: 60 }}>
        AB
      </MediaFigure>
      <MediaBody as={undefined}>Message</MediaBody>
    </MediaObject>,
  );

  const figure = row.firstElementChild!;
  const body = row.lastElementChild!;

  for (const part of [row, figure, body]) {
    expect(part.tagName).toBe("SPAN");
  }

  const box = figure.getBoundingClientRect();
  const text = body.getBoundingClientRect();
  expect(text.top).toBe(box.top);
  expect(text.left).toBe(box.right);
  expect(text.right).toBe(row.getBoundingClientRect().right);
});

test.each(["ltr", "rtl"])("fixed figures surround a wrapping nested reply in %s", (dir) => {
  const row = render(
    <MediaObject dir={dir} style={{ width: 240 }} verticalAlign="center">
      <MediaFigure spacing="space40" style={{ width: 48 }}>
        A
      </MediaFigure>
      <MediaBody>
        A long message with multiple words
        <MediaObject>
          <MediaFigure spacing="space20">B</MediaFigure>
          <MediaBody>{"verylongaddress".repeat(8)}</MediaBody>
        </MediaObject>
      </MediaBody>
      <MediaFigure align="end" spacing="space20" style={{ width: 32 }}>
        C
      </MediaFigure>
    </MediaObject>,
  );

  const start = row.firstElementChild!.getBoundingClientRect();
  const end = row.lastElementChild!.getBoundingClientRect();
  const body = row.children[1]!;
  const text = body.getBoundingClientRect();
  expect(start.width).toBe(48);
  expect(end.width).toBe(32);
  expect(dir === "ltr" ? text.left - start.right : start.left - text.right).toBe(12);
  expect(dir === "ltr" ? end.left - text.right : text.left - end.right).toBe(4);

  for (const box of [start, end]) {
    expect(box.top + box.height / 2).toBeCloseTo(text.top + text.height / 2, 1);
  }

  const reply = body.lastElementChild!.lastElementChild!;
  expect(reply.clientHeight).toBeGreaterThan(start.height);
  expect(reply.scrollWidth).toBe(reply.clientWidth);
  expect(row.scrollWidth).toBe(row.clientWidth);
});

test("custom elements keep refs, attributes, focus, events and style overrides", async () => {
  const row = createRef<HTMLElement>();
  const button = createRef<HTMLButtonElement>();
  const body = createRef<HTMLParagraphElement>();
  const click = vi.fn();
  render(
    <MediaObject
      alignItems={["center", "flex-end"]}
      aria-label="Post"
      as="article"
      marginBottom="space20"
      marginTop="space40"
      ref={row}
    >
      <MediaFigure
        _focus={{ marginInlineEnd: "space20" }}
        as="button"
        marginInlineEnd="space40"
        onClick={click}
        ref={button}
        spacing="space20"
        type="button"
      >
        Reply
      </MediaFigure>
      <MediaBody
        as="p"
        className="message"
        overflowWrap="normal"
        ref={body}
        style={{ flexGrow: 2 }}
      >
        Hello
      </MediaBody>
    </MediaObject>,
  );
  expect(row.current?.tagName).toBe("ARTICLE");
  expect(row.current?.getAttribute("aria-label")).toBe("Post");
  expect(computed(row.current!, "margin-top")).toBe("12px");
  expect(computed(row.current!, "margin-bottom")).toBe("4px");
  await page.viewport(399, 600);
  expect(computed(row.current!, "align-items")).toBe("center");
  await page.viewport(400, 600);
  expect(computed(row.current!, "align-items")).toBe(resolve("align-items", "flex-end"));
  expect(computed(button.current!, "margin-inline-end")).toBe("12px");
  expect(body.current?.classList.contains("message")).toBe(true);
  expect(computed(body.current!, "overflow-wrap")).toBe("normal");
  expect(computed(body.current!, "flex-grow")).toBe("2");
  await userEvent.tab();
  expect(document.activeElement).toBe(button.current);
  expect(computed(button.current!, "margin-inline-end")).toBe("4px");
  await userEvent.keyboard("{Enter}");
  expect(click).toHaveBeenCalledOnce();
});
