import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { darkTheme, lightTheme } from "../../tokens/index.ts";
import { Stack } from "../stack/index.ts";
import { Paragraph } from "./index.ts";

test.each(["light", "dark", "brand"])("paragraph spacing in %s", (theme) => {
  const group = render(
    <div data-panda-theme={theme}>
      <Paragraph>Introduction</Paragraph>
      <Stack gap="space70" orientation="vertical">
        <Paragraph marginBottom="space0">First update</Paragraph>
        <Paragraph marginBottom="space0">Second update</Paragraph>
      </Stack>
      <Paragraph>Conclusion</Paragraph>
    </div>,
  );

  const paragraphs = group.querySelectorAll("p");
  const first = paragraphs.item(1);
  const second = paragraphs.item(2);
  const space = resolve("margin-bottom", lightTheme.spacings.space70);

  expect(computed(paragraphs.item(0), "margin-bottom")).toBe(space);
  expect(computed(paragraphs.item(3), "margin-bottom")).toBe(space);
  expect(computed(first, "margin-bottom")).toBe("0px");
  expect(computed(second, "margin-bottom")).toBe("0px");
  expect(second.getBoundingClientRect().top - first.getBoundingClientRect().bottom).toBe(
    Number.parseFloat(space),
  );
});

test.each([
  { name: "light", theme: lightTheme },
  { name: "dark", theme: darkTheme },
])("paragraph typography in $name", ({ name, theme }) => {
  const paragraph = render(<Paragraph data-panda-theme={name}>Delivery updates</Paragraph>);

  expect(paragraph.tagName).toBe("P");
  expect(computed(paragraph, "color")).toBe(resolve("color", theme.textColors.colorText));
  expect(computed(paragraph, "font-size")).toBe(resolve("font-size", theme.fontSizes.fontSize30));
  expect(computed(paragraph, "font-weight")).toBe(theme.fontWeights.fontWeightNormal);
  expect(computed(paragraph, "line-height")).toBe(
    resolve("line-height", theme.lineHeights.lineHeight40),
  );
});

test("the paragraph receives attributes, style overrides and focus events from a link", async () => {
  const ref = createRef<HTMLParagraphElement>();
  const onFocus = vi.fn();

  const paragraph = render(
    <Paragraph
      aria-live="polite"
      className="notice"
      id="updates"
      lineHeight="lineHeight30"
      marginBottom="space40"
      onFocus={onFocus}
      ref={ref}
      style={{ fontWeight: 700 }}
    >
      Read the <a href="#updates">delivery updates</a>.
    </Paragraph>,
  );

  expect(ref.current).toBe(paragraph);
  expect(paragraph.id).toBe("updates");
  expect(paragraph.getAttribute("aria-live")).toBe("polite");
  expect(paragraph.classList.contains("notice")).toBe(true);
  expect(computed(paragraph, "line-height")).toBe(
    resolve("line-height", lightTheme.lineHeights.lineHeight30),
  );
  expect(computed(paragraph, "margin-bottom")).toBe(
    resolve("margin-bottom", lightTheme.spacings.space40),
  );
  expect(computed(paragraph, "font-weight")).toBe("700");

  await userEvent.tab();
  expect(document.activeElement).toBe(paragraph.querySelector("a"));
  expect(onFocus).toHaveBeenCalledOnce();
});

test("undefined style props keep the paragraph defaults", () => {
  const paragraph = render(
    <div style={{ fontWeight: 700 }}>
      <Paragraph data-target fontWeight={undefined} lineHeight={undefined} marginBottom={undefined}>
        Delivery updates
      </Paragraph>
    </div>,
  );

  expect(computed(paragraph, "font-weight")).toBe(lightTheme.fontWeights.fontWeightNormal);
  expect(computed(paragraph, "line-height")).toBe(
    resolve("line-height", lightTheme.lineHeights.lineHeight40),
  );
  expect(computed(paragraph, "margin-bottom")).toBe(
    resolve("margin-bottom", lightTheme.spacings.space70),
  );
});

test("responsive overrides keep the paragraph defaults below md", async () => {
  const paragraph = render(
    <div style={{ fontWeight: 700 }}>
      <Paragraph
        data-target
        fontWeight={{ md: "fontWeightMedium" }}
        lineHeight={{ md: "lineHeight50" }}
        marginBottom={{ md: "space0" }}
      >
        Delivery updates
      </Paragraph>
    </div>,
  );

  const { fontWeights, lineHeights, spacings } = lightTheme;

  for (const [width, weight, height, margin] of [
    [1023, fontWeights.fontWeightNormal, lineHeights.lineHeight40, spacings.space70],
    [1024, fontWeights.fontWeightMedium, lineHeights.lineHeight50, spacings.space0],
  ] as const) {
    await page.viewport(width, 600);
    expect(computed(paragraph, "font-weight")).toBe(weight);
    expect(computed(paragraph, "line-height")).toBe(resolve("line-height", height));
    expect(computed(paragraph, "margin-bottom")).toBe(resolve("margin-bottom", margin));
  }
});
