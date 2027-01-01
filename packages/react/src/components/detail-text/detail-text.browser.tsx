import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { darkTheme, lightTheme } from "../../tokens/index.ts";
import { Box } from "../box/index.ts";
import { Text } from "../text/index.ts";
import { DetailText } from "./index.ts";

test.each([
  { name: "light", theme: lightTheme },
  { name: "dark", theme: darkTheme },
])("translated metadata wraps beside the primary text in $name", ({ name, theme }) => {
  const row = render(
    <Box
      alignItems="baseline"
      data-panda-theme={name}
      display="flex"
      gap="space40"
      lang="de"
      width="size30"
    >
      <Text as="strong">Rechnung</Text>
      <DetailText>Zuletzt aktualisiert am Donnerstag, dem 12. September um 14 Uhr</DetailText>
    </Box>,
  );

  const primary = row.querySelectorAll("strong").item(0);
  const detail = row.querySelectorAll("div").item(0);
  expect(detail.tagName).toBe("DIV");
  expect(detail.getBoundingClientRect().left).toBeGreaterThan(
    primary.getBoundingClientRect().right,
  );
  expect(row.scrollWidth).toBeLessThanOrEqual(row.clientWidth);
  expect(detail.clientHeight).toBeGreaterThan(Number.parseFloat(computed(detail, "line-height")));
  expect(computed(primary, "font-size")).toBe(resolve("font-size", theme.fontSizes.fontSize30));
  expect(computed(detail, "font-size")).toBe(resolve("font-size", theme.fontSizes.fontSize20));
  expect(computed(detail, "line-height")).toBe(
    resolve("line-height", theme.lineHeights.lineHeight20),
  );
  expect(computed(detail, "color")).toBe(resolve("color", theme.textColors.colorTextWeak));
  expect(computed(detail, "font-weight")).toBe(theme.fontWeights.fontWeightMedium);
  expect(computed(detail, "margin-top")).toBe(resolve("margin-top", theme.spacings.space30));
});

test("a caption receives the ref, attributes, events and style overrides", async () => {
  const ref = createRef<HTMLElement>();
  const onFocus = vi.fn();

  const figure = render(
    <figure>
      <DetailText
        aria-live="polite"
        as="figcaption"
        className="caption"
        color="colorTextNew"
        id="source"
        marginTop="space0"
        onFocus={onFocus}
        ref={ref}
        style={{ fontWeight: 700 }}
      >
        <a href="#source">Source</a>
      </DetailText>
    </figure>,
  );

  const caption = figure.querySelectorAll("figcaption").item(0);
  expect(caption.matches("figcaption.caption#source")).toBe(true);
  expect(ref.current).toBe(caption);
  expect(caption.getAttribute("aria-live")).toBe("polite");
  expect(computed(caption, "margin-top")).toBe("0px");
  expect(computed(caption, "color")).toBe(resolve("color", lightTheme.textColors.colorTextNew));
  expect(computed(caption, "font-weight")).toBe("700");
  await userEvent.tab();
  expect(onFocus).toHaveBeenCalledOnce();
});

test("responsive and hover styles preserve defaults until active", async () => {
  const detail = render(
    <DetailText _hover={{ color: "colorTextNew" }} marginTop={{ md: "space60" }}>
      Updated today
    </DetailText>,
  );

  await page.viewport(800, 600);
  expect(computed(detail, "margin-top")).toBe(resolve("margin-top", lightTheme.spacings.space30));
  await page.viewport(1024, 600);
  expect(computed(detail, "margin-top")).toBe(resolve("margin-top", lightTheme.spacings.space60));
  await userEvent.hover(detail);
  expect(computed(detail, "color")).toBe(resolve("color", lightTheme.textColors.colorTextNew));
});

test("display overrides respect hidden and hidden until found", () => {
  const detail = render(
    <DetailText display="flex" hidden>
      Invoice date
    </DetailText>,
  );

  expect(computed(detail, "display")).toBe("none");
  detail.setAttribute("hidden", "Until-Found");
  expect(computed(detail, "display")).toBe("flex");
  expect(computed(detail, "content-visibility")).toBe("hidden");
  detail.removeAttribute("hidden");
  expect(computed(detail, "display")).toBe("flex");
  expect(detail.clientHeight).toBeGreaterThan(0);
});
