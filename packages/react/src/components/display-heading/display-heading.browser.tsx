import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { darkTheme, lightTheme } from "../../tokens/index.ts";
import { DisplayHeading } from "./index.ts";

const variants = [
  ["displayHeading10", "fontSizeDisplay30", "lineHeightDisplay30", "space170"],
  ["displayHeading20", "fontSizeDisplay20", "lineHeightDisplay20", "space130"],
  ["displayHeading30", "fontSizeDisplay10", "lineHeightDisplay10", "space90"],
] as const;

test.each([
  ["light", lightTheme, lightTheme.textColors.colorText],
  ["dark", darkTheme, darkTheme.textColors.colorText],
  ["brand", lightTheme, "rgb(1 2 3)"],
] as const)("display sizes and overrides use the %s theme", (name, theme, color) => {
  const group = render(
    <div data-panda-theme={name}>
      {variants.map(([variant]) => (
        <div key={variant}>
          <DisplayHeading as="h2" variant={variant}>
            {variant}
          </DisplayHeading>
          <DisplayHeading as="span" marginBottom="space0" variant={variant}>
            {variant}
          </DisplayHeading>
        </div>
      ))}
    </div>,
  );

  for (const [index, [, size, height, space]] of variants.entries()) {
    const heading = group.querySelectorAll("h2").item(index);
    const span = group.querySelectorAll("span").item(index);
    expect(computed(heading, "color")).toBe(resolve("color", color));
    expect(computed(heading, "font-family")).toBe(
      resolve("font-family", theme.fonts.fontFamilyDisplay),
    );
    expect(computed(heading, "font-weight")).toBe(theme.fontWeights.fontWeightExtrabold);
    expect(computed(heading, "font-size")).toBe(resolve("font-size", theme.fontSizes[size]));
    expect(computed(heading, "line-height")).toBe(
      resolve("line-height", theme.lineHeights[height]),
    );
    expect(computed(heading, "margin-bottom")).toBe(
      resolve("margin-bottom", theme.spacings[space]),
    );
    expect(computed(span, "display")).toBe("block");
    expect(computed(span, "margin-bottom")).toBe("0px");
  }
});

test("only native headings appear in the outline, regardless of size", async () => {
  render(
    <main>
      <DisplayHeading as="h1" variant="displayHeading30">
        Account
      </DisplayHeading>
      <DisplayHeading as="h2" variant="displayHeading10">
        Usage
      </DisplayHeading>
      <DisplayHeading as="h3" variant="displayHeading20">
        Calls
      </DisplayHeading>
      <DisplayHeading as="h4" variant="displayHeading10">
        Incoming
      </DisplayHeading>
      <DisplayHeading as="h5" variant="displayHeading20">
        Today
      </DisplayHeading>
      <DisplayHeading as="h6" variant="displayHeading30">
        Missed
      </DisplayHeading>
      <DisplayHeading as="header" variant="displayHeading10">
        Summary
      </DisplayHeading>
      <DisplayHeading as="div" variant="displayHeading10">
        Total
      </DisplayHeading>
      <DisplayHeading as="span" variant="displayHeading10">
        42
      </DisplayHeading>
    </main>,
  );
  expect(page.getByRole("heading").elements()).toHaveLength(6);

  for (const [index, name] of [
    "Account",
    "Usage",
    "Calls",
    "Incoming",
    "Today",
    "Missed",
  ].entries()) {
    await expect.element(page.getByRole("heading", { level: index + 1, name })).toBeVisible();
  }
});

test("the selected element receives attributes, events, styles and the ref", async () => {
  const ref = createRef<HTMLHeadingElement>();
  const onFocus = vi.fn();

  const heading = render(
    <DisplayHeading
      _hover={{ color: "colorTextWeak" }}
      aria-label="Delivery status"
      as="h2"
      className="title"
      color="colorTextDecorative20"
      display="inline"
      fontWeight="fontWeightNormal"
      id="status"
      onFocus={onFocus}
      ref={ref}
      style={{ fontWeight: 700 }}
      tabIndex={-1}
      variant="displayHeading10"
    >
      <i>Status</i>
    </DisplayHeading>,
  );

  expect(ref.current).toBe(heading);
  expect(heading.id).toBe("status");
  expect(heading.classList.contains("title")).toBe(true);
  expect(computed(heading, "display")).toBe("inline");
  expect(computed(heading, "font-weight")).toBe("700");
  expect(computed(heading, "color")).toBe(
    resolve("color", lightTheme.textColors.colorTextDecorative20),
  );
  ref.current?.focus();
  const title = page.getByRole("heading", { name: "Delivery status" });
  await expect.element(title).toHaveFocus();
  expect(onFocus).toHaveBeenCalledOnce();
  await userEvent.hover(title);
  expect(computed(heading, "color")).toBe(resolve("color", lightTheme.textColors.colorTextWeak));
});

test("hidden takes no space and until-found preserves the selected display", () => {
  const title = render(
    <DisplayHeading as="span" display="inline-block" hidden variant="displayHeading20">
      Results
    </DisplayHeading>,
  );

  expect(title.getBoundingClientRect()).toMatchObject({ height: 0, width: 0 });

  for (const value of ["until-found", "Until-Found"]) {
    title.setAttribute("hidden", value);
    expect(computed(title, "display")).toBe("inline-block");
    expect(computed(title, "content-visibility")).toBe("hidden");
  }

  title.removeAttribute("hidden");
  expect(computed(title, "display")).toBe("inline-block");
  expect(title.clientHeight).toBeGreaterThan(0);
});

test("responsive sizes wrap at twice the root text size", async () => {
  const title = render(
    <DisplayHeading
      as="h2"
      fontSize={{ md: "fontSizeDisplay30" }}
      lineHeight={{ md: "lineHeightDisplay30" }}
      overflowWrap="anywhere"
      variant="displayHeading30"
    >
      Welcome to Twilio
    </DisplayHeading>,
  );

  await page.viewport(320, 600);
  expect(computed(title, "font-size")).toBe("32px");
  const root = document.documentElement.style;
  const original = root.fontSize;

  try {
    root.fontSize = "200%";
    expect(computed(title, "font-size")).toBe("64px");
    expect(computed(title, "line-height")).toBe("80px");
    expect(title.clientHeight).toBeGreaterThan(80);
    expect(title.scrollHeight).toBe(title.clientHeight);
    expect(title.scrollWidth).toBeLessThanOrEqual(title.clientWidth);
  } finally {
    root.fontSize = original;
  }

  await page.viewport(1024, 600);
  expect(computed(title, "font-size")).toBe("64px");
  expect(computed(title, "line-height")).toBe("80px");
});
