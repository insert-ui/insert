import { createRef } from "react";
import { expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render } from "../../../browser-setup/render.ts";
import { Button } from "../button/index.ts";
import { ScreenReaderOnly } from "./index.ts";

test("hidden text names and describes a control", async () => {
  const ref = createRef<HTMLSpanElement>();

  const button = render(
    <>
      <Button aria-describedby="hint">
        Delete
        <ScreenReaderOnly ref={ref}>invoice</ScreenReaderOnly>
      </Button>
      <ScreenReaderOnly id="hint">This action is permanent.</ScreenReaderOnly>
    </>,
  );

  expect(ref.current).toBeInstanceOf(HTMLSpanElement);
  await expect.element(page.elementLocator(button)).toHaveAccessibleName("Delete invoice");
  await expect
    .element(page.elementLocator(button))
    .toHaveAccessibleDescription("This action is permanent.");
  await userEvent.tab();
  expect(document.activeElement).toBe(button);
  expect(button.matches(":focus-visible")).toBe(true);
  expect(computed(ref.current!, "clip-path")).toBe("inset(50%)");
});

test("long translations take no layout space or extra scroll width at 200% zoom", () => {
  const container = render(
    <div style={{ position: "relative", width: 100, zoom: 2 }}>
      <ScreenReaderOnly lang="de">
        Diese Rechnung und alle zugehörigen Dokumente werden dauerhaft gelöscht.
      </ScreenReaderOnly>
    </div>,
  );

  expect(container.getBoundingClientRect().height).toBe(0);
  expect(container.scrollWidth).toBe(container.clientWidth);

  const text = container.firstElementChild!;

  expect(text.getBoundingClientRect()).toMatchObject({ height: 2, width: 2 });
  expect(computed(text, "clip-path")).toBe("inset(50%)");
  expect(computed(text, "overflow")).toBe("hidden");
  expect(computed(text, "white-space")).toBe("nowrap");
});

test("focus on the element or a child does not reveal hidden content", async () => {
  const ref = createRef<HTMLAnchorElement>();

  const link = render(
    <>
      <ScreenReaderOnly as="a" className="custom" href="#main" ref={ref} textTransform="uppercase">
        First
      </ScreenReaderOnly>
      <ScreenReaderOnly style={{ fontWeight: 700 }}>
        <a href="#main">Second</a>
      </ScreenReaderOnly>
    </>,
  );

  const wrapper = link.nextElementSibling!;

  expect(ref.current).toBe(link);
  expect(link.getAttribute("href")).toBe("#main");
  expect(link.classList.contains("custom")).toBe(true);
  expect(computed(link, "text-transform")).toBe("uppercase");
  expect(computed(wrapper, "font-weight")).toBe("700");
  await userEvent.tab();
  expect(document.activeElement).toBe(link);
  expect(computed(link, "clip-path")).toBe("inset(50%)");
  await userEvent.tab();
  expect(document.activeElement).toBe(wrapper.firstElementChild);
  expect(computed(wrapper, "clip-path")).toBe("inset(50%)");
});
