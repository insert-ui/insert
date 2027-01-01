import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { darkTheme, lightTheme } from "../../tokens/index.ts";
import { Text } from "../text/index.ts";
import { ExampleText } from "./index.ts";

test.each([
  { name: "light", theme: lightTheme },
  { name: "dark", theme: darkTheme },
  { name: "brand", theme: lightTheme },
])("sample input uses the surrounding color and the $name theme", ({ name, theme }) => {
  const paragraph = render(
    <Text as="p" data-panda-theme={name}>
      For example, <ExampleText>Evening delivery</ExampleText>.
    </Text>,
  );

  const sample = paragraph.querySelector("samp")!;
  const input = sample.querySelector("kbd")!;

  expect(input.textContent).toBe("Evening delivery");
  expect(computed(sample, "display")).toBe("inline-block");
  expect(computed(input, "display")).toBe("inline-block");
  expect(computed(input, "color")).toBe(computed(paragraph, "color"));
  expect(computed(input, "background-color")).toBe(
    resolve("background-color", theme.backgroundColors.colorBackground),
  );
  expect(computed(input, "font-family")).toBe(resolve("font-family", theme.fonts.fontFamilyText));
  expect(computed(input, "font-size")).toBe(resolve("font-size", theme.fontSizes.fontSize30));
  expect(computed(input, "font-weight")).toBe(theme.fontWeights.fontWeightMedium);
  expect(computed(input, "line-height")).toBe(
    resolve("line-height", theme.lineHeights.lineHeight40),
  );
  expect(computed(input, "border-radius")).toBe(
    resolve("border-radius", theme.radii.borderRadius20),
  );

  for (const side of ["padding-left", "padding-right"]) {
    expect(computed(input, side)).toBe(resolve(side, theme.spacings.space30));
  }
});

test("hidden examples leave no layout gap and can be revealed", () => {
  const sample = render(<ExampleText hidden>Evening delivery</ExampleText>);
  const input = sample.querySelector("kbd")!;

  expect(computed(sample, "display")).toBe("none");
  expect(computed(input, "display")).toBe("none");

  for (const value of ["until-found", "Until-Found", "UNTIL-FOUND"]) {
    input.setAttribute("hidden", value);
    expect(computed(sample, "display")).toBe("inline-block");
    expect(computed(input, "display")).toBe("inline-block");
    expect(computed(input, "content-visibility")).toBe("hidden");
  }

  input.removeAttribute("hidden");
  expect(sample.getBoundingClientRect().width).toBeGreaterThan(0);
  expect(computed(input, "content-visibility")).toBe("visible");
});

test("the kbd accepts native props and responsive, state and inline styles", async () => {
  const ref = createRef<HTMLElement>();
  const onMouseEnter = vi.fn();

  const sample = render(
    <ExampleText
      _hover={{ backgroundColor: "colorBackgroundWeak" }}
      aria-live="polite"
      className="response"
      fontFamily="fontFamilyCode"
      fontWeight="fontWeightNormal"
      onMouseEnter={onMouseEnter}
      paddingX={{ md: "space50" }}
      ref={ref}
      style={{ fontWeight: 700 }}
    >
      Evening delivery
    </ExampleText>,
  );

  const input = sample.querySelector("kbd")!;
  expect(ref.current).toBe(input);
  expect(input.classList.contains("response")).toBe(true);
  expect(input.getAttribute("aria-live")).toBe("polite");
  expect(computed(input, "font-family")).toBe(
    resolve("font-family", lightTheme.fonts.fontFamilyCode),
  );
  expect(computed(input, "font-weight")).toBe("700");
  await page.viewport(375, 600);
  expect(computed(input, "padding-left")).toBe(
    resolve("padding-left", lightTheme.spacings.space30),
  );
  await page.viewport(1024, 600);
  expect(computed(input, "padding-left")).toBe(
    resolve("padding-left", lightTheme.spacings.space50),
  );
  await userEvent.hover(input);
  expect(onMouseEnter).toHaveBeenCalled();
  expect(computed(input, "background-color")).toBe(
    resolve("background-color", lightTheme.backgroundColors.colorBackgroundWeak),
  );
});
