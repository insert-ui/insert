import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { lightTheme } from "../../tokens/index.ts";
import { Text } from "../text/index.ts";
import { InlineCode } from "./index.ts";

const { backgroundColors, borderColors, borderWidths, fonts, radii, spacings } = lightTheme;

test("code keeps the surrounding typography and marks the fragment with a border and code font", () => {
  const parent = render(
    <Text as="p" color="colorTextLink" fontSize="fontSize50" lineHeight="lineHeight60">
      Set <InlineCode>orientation</InlineCode> first.
    </Text>,
  );

  const code = parent.querySelector("code")!;

  for (const property of ["color", "font-size", "line-height"]) {
    expect(computed(code, property)).toBe(computed(parent, property));
  }

  expect(computed(code, "display")).toBe("inline");
  expect(computed(code, "font-family")).toBe(resolve("font-family", fonts.fontFamilyCode));
  expect(computed(code, "background-color")).toBe(
    resolve("background-color", backgroundColors.colorBackgroundWeak),
  );
  expect(computed(code, "border-color")).toBe(
    resolve("border-color", borderColors.colorBorderWeak),
  );
  expect(computed(code, "border-width")).toBe(resolve("width", borderWidths.borderWidth10));
  expect(computed(code, "border-style")).toBe("solid");
  expect(computed(code, "border-radius")).toBe(resolve("border-radius", radii.borderRadius20));
  expect(computed(code, "padding-left")).toBe(resolve("padding-left", spacings.space20));
  expect(computed(code, "padding-right")).toBe(resolve("padding-right", spacings.space20));
});

test("a long identifier stays visible in a narrow column", () => {
  const column = render(
    <div style={{ width: 120 }}>
      <InlineCode>WQC0000001111111122234444444</InlineCode>
    </div>,
  );

  expect(column.scrollWidth).toBe(column.clientWidth);
  expect(column.textContent).toBe("WQC0000001111111122234444444");
  expect(column.querySelector("code")!.getClientRects().length).toBeGreaterThan(1);
});

test("the code element receives native props and responsive, hover and inline overrides", async () => {
  const ref = createRef<HTMLElement>();
  const onCopy = vi.fn();

  const code = render(
    <InlineCode
      _hover={{ backgroundColor: "colorBackground" }}
      aria-describedby="details"
      borderStyle="dashed"
      className="identifier"
      onCopy={onCopy}
      paddingX={["space30", "space40"]}
      ref={ref}
      style={{ borderStyle: "dotted" }}
    >
      Service
    </InlineCode>,
  );

  expect(ref.current).toBe(code);
  expect(code.getAttribute("aria-describedby")).toBe("details");
  expect(code.classList.contains("identifier")).toBe(true);
  code.dispatchEvent(new ClipboardEvent("copy", { bubbles: true }));
  expect(onCopy).toHaveBeenCalledOnce();
  expect(computed(code, "border-style")).toBe("dotted");
  await page.viewport(399, 600);
  expect(computed(code, "padding-left")).toBe(resolve("padding-left", spacings.space30));
  await page.viewport(400, 600);
  expect(computed(code, "padding-left")).toBe(resolve("padding-left", spacings.space40));
  await userEvent.hover(code);
  expect(computed(code, "background-color")).toBe(
    resolve("background-color", backgroundColors.colorBackground),
  );
});
