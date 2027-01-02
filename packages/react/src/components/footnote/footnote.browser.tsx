import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { lightTheme } from "../../tokens/index.ts";
import { Footnote } from "./index.ts";

const { backgroundColors, boxShadows, textColors } = lightTheme;

test("a static superscript keeps its text and adds no tab stop", async () => {
  const ref = createRef<HTMLElement>();

  const marker = render(
    <>
      <Footnote ref={ref}>12</Footnote>
      <Footnote tooltipText="">13</Footnote>
      <a href="#sources">Sources</a>
    </>,
  );

  expect(ref.current).toBe(marker);
  expect(marker.tagName).toBe("SUP");
  expect(marker).toHaveTextContent("12");
  expect(marker).toHaveAttribute("data-paste-element", "FOOTNOTE");
  expect(marker.getBoundingClientRect().height).toBe(24);
  expect(computed(marker, "background-color")).toBe(
    resolve("background-color", backgroundColors.colorBackgroundBodyElevation),
  );
  expect(computed(marker, "color")).toBe(resolve("color", textColors.colorTextWeak));
  await expect.element(page.getByRole("button")).not.toBeInTheDocument();
  await userEvent.tab();
  await expect.element(page.getByRole("link")).toHaveFocus();
});

test.each([undefined, "This is a footnote"])(
  "hidden markers take no space and restore overrides with %s",
  (tooltipText) => {
    const marker = render(
      <Footnote
        className="source"
        color="colorTextSuccess"
        display="inline-block"
        fontWeight="fontWeightBold"
        hidden
        style={{ letterSpacing: 1 }}
        tooltipText={tooltipText}
      >
        12
      </Footnote>,
    );

    expect(marker.getBoundingClientRect()).toMatchObject({ height: 0, width: 0 });
    marker.removeAttribute("hidden");
    expect(marker).toHaveClass("source");
    const label = marker.querySelector("button") ?? marker;
    expect(computed(label, "color")).toBe(resolve("color", textColors.colorTextSuccess));
    expect(computed(label, "font-weight")).toBe("700");
    expect(computed(marker, "letter-spacing")).toBe("1px");
    marker.setAttribute("hidden", "Until-Found");
    expect(computed(marker, "display")).toBe("inline-block");
    expect(computed(marker, "content-visibility")).toBe("hidden");
  },
);

test("the tooltip describes the focused button until Escape", async () => {
  const focus = vi.fn();

  const marker = render(
    <Footnote aria-details="sources" element="foo" onFocus={focus} tooltipText="This is a footnote">
      12
    </Footnote>,
  );

  const button = page.getByRole("button", { name: "12" });
  const tip = page.getByRole("tooltip");
  expect(button.element().clientHeight).toBe(24);
  expect(marker).toHaveAttribute("aria-details", "sources");
  expect(marker).toHaveAttribute("data-paste-element", "foo");
  await expect.element(button).toHaveAttribute("data-paste-element", "foo_TOOLTIP_BUTTON");
  expect(computed(button.element(), "box-shadow")).toBe(
    resolve("box-shadow", boxShadows.shadowBorderBottom),
  );
  await userEvent.tab();
  await expect.element(tip).toHaveAttribute("data-paste-element", "foo_TOOLTIP");
  await expect.element(button).toHaveAccessibleDescription("This is a footnote");
  expect(focus).toHaveBeenCalledOnce();
  await expect
    .poll(() => computed(button.element(), "box-shadow"))
    .toBe(resolve("box-shadow", boxShadows.shadowFocus));
  await userEvent.keyboard("{Escape}");
  await expect.element(tip).not.toBeInTheDocument();
  await expect.element(button).toHaveFocus();
  await expect.element(button).not.toHaveAttribute("aria-describedby");
});

test("a long translation wraps at double zoom and remains available on hover", async () => {
  const name = "Quellenverzeichnis der Jahresabschlussberichte";
  const text = "Informationen zur Telekommunikationsdienstleistungsverordnung";

  const row = render(
    <div lang="de" style={{ width: 112, zoom: 2 }}>
      <Footnote>{name}</Footnote>
      <Footnote tooltipText={text}>{name}</Footnote>
    </div>,
  );

  expect(row.scrollWidth).toBe(row.clientWidth);

  for (const marker of row.children) {
    expect(marker.clientHeight).toBeGreaterThan(24);
    expect(marker.scrollHeight).toBe(marker.clientHeight);
    expect(computed(marker, "text-overflow")).toBe("clip");
  }

  const button = page.getByRole("button", { name });
  await page.getByText(name, { exact: true }).first().hover();
  await button.hover();
  const tip = page.getByRole("tooltip");
  await expect.element(tip).toHaveTextContent(text);
  expect(tip.element().scrollWidth).toBe(tip.element().clientWidth);
  await expect
    .poll(() => computed(button.element(), "box-shadow"))
    .toBe(resolve("box-shadow", boxShadows.shadowBorderWeaker));
  await button.click();
  await expect.element(tip).not.toBeInTheDocument();
});

test("wrapped markers keep the same responsive line height with a tooltip", async () => {
  const text = "Quellenverzeichnis der Jahresabschlussberichte";

  const row = render(
    <div lang="de" style={{ width: 192 }}>
      <Footnote lineHeight={["lineHeight30", "lineHeight40"]}>{text}</Footnote>
      <Footnote lineHeight={["lineHeight30", "lineHeight40"]} tooltipText="Quelle">
        {text}
      </Footnote>
    </div>,
  );

  const plain = row.firstElementChild!;
  const button = page.getByRole("button", { name: text }).element();

  for (const [width, lineHeight] of [
    [360, 20],
    [400, 24],
  ] as const) {
    await page.viewport(width, 600);
    expect(computed(plain, "line-height")).toBe(`${lineHeight}px`);
    expect(computed(button, "line-height")).toBe(`${lineHeight}px`);
    expect(plain.clientHeight).toBeGreaterThan(lineHeight + 8);
    expect(button.clientHeight).toBe(plain.clientHeight);
  }
});
