import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent, cdp } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { Text } from "../text/index.ts";
import { lightTheme, darkTheme } from "../../tokens/index.ts";
import { ProgressBar, ProgressBarLabel, ProgressBarFill } from "./index.ts";

test("the label names the bar without repeating the visible value", async () => {
  const bar = createRef<HTMLDivElement>();
  const label = createRef<HTMLDivElement>();
  const click = vi.fn();
  render(
    <>
      <ProgressBarLabel htmlFor="file" ref={label} valueLabel="3 KB">
        Upload
      </ProgressBarLabel>
      <ProgressBar
        aria-describedby="help"
        id="file"
        maxValue={12}
        onClick={click}
        ref={bar}
        value={3}
        valueLabel="3 of 12 KB"
      />
      <span id="help">Keep this tab open.</span>
    </>,
  );
  const upload = page.getByRole("progressbar", { exact: true, name: "Upload" });
  await expect.element(upload).toHaveAccessibleDescription("Keep this tab open.");
  expect(upload.element()).toBe(bar.current);
  expect(label.current?.tagName).toBe("DIV");
  expect(label.current?.textContent).toContain("3 KB");
  await expect.element(upload).toHaveAttribute("aria-valuetext", "3 of 12 KB");
  await userEvent.click(upload);
  expect(click).toHaveBeenCalledOnce();
});

test("explicit names take precedence and unknown progress has no value", async () => {
  render(
    <>
      <span id="name">Convert</span>
      <ProgressBar aria-labelledby="name" id="one" isIndeterminate value={70} valueLabel="70%" />
      <ProgressBar
        aria-label="Upload"
        formatOptions={{ minimumFractionDigits: 1, style: "decimal" }}
        id="two"
        maxValue={20}
        value={7}
      />
    </>,
  );
  const unknown = page.getByRole("progressbar", { name: "Convert" }).element();
  expect(unknown.matches("[aria-valuenow],[aria-valuetext]")).toBe(false);
  expect(unknown.getAnimations({ subtree: true }).length).toBeGreaterThan(0);
  const upload = page.getByRole("progressbar", { name: "Upload" }).element();
  expect(upload.getAttribute("aria-valuetext")).toBe("7.0");
  expect(upload.hasAttribute("aria-labelledby")).toBe(false);
});

test.each([
  [undefined, undefined, 0, 0],
  [Number.NaN, 100, 0, 0],
  [-1, 100, 0, 0],
  [688, 834, 688, 82],
  [120, 100, 100, 100],
] as const)(
  "value %s of %s has matching visual and accessible bounds",
  (value, maxValue, current, percent) => {
    const bar = render(<ProgressBar aria-label="Review" maxValue={maxValue} value={value} />);
    expect(bar.getAttribute("aria-valuemin")).toBe("0");
    expect(bar.getAttribute("aria-valuemax")).toBe(String(maxValue ?? 100));
    expect(bar.getAttribute("aria-valuenow")).toBe(String(current));
    expect(bar.getAttribute("aria-valuetext")).toBe(`${percent}%`);
    expect(bar.clientHeight).toBe(8);
    expect(bar.clientWidth).toBe(document.body.clientWidth);
    expect(bar.firstElementChild?.clientHeight).toBe(8);
    expect(bar.firstElementChild?.clientWidth).toBeCloseTo((bar.clientWidth * percent) / 100, 0);
  },
);

test.each([
  [false, false, "colorBackgroundPrimary"],
  [false, true, "colorBackgroundError"],
  [true, false, "colorBackgroundStronger"],
  [true, true, "colorBackgroundError"],
] as const)("disabled %s and error %s use the theme colors", (disabled, hasError, color) => {
  const bar = render(
    <ProgressBar aria-label="Review" disabled={disabled} hasError={hasError} value={60} />,
  );

  for (const [name, theme] of [
    ["light", lightTheme],
    ["dark", darkTheme],
  ] as const) {
    bar.setAttribute("data-panda-theme", name);
    expect(computed(bar, "background-color")).toBe(
      resolve(
        "color",
        theme.backgroundColors[disabled ? "colorBackground" : "colorBackgroundStrong"],
      ),
    );
    expect(computed(bar.firstElementChild!, "background-color")).toBe(
      resolve("color", theme.backgroundColors[color]),
    );
  }
});

test("responsive styles and part overrides preserve the calculated width", async () => {
  const bar = render(
    <>
      <ProgressBar
        className="task"
        height={["sizeBase30", "sizeBase40"]}
        id="task"
        style={{ opacity: 0.8 }}
        value={50}
      >
        <ProgressBarFill
          backgroundColor="colorBackgroundBrand"
          borderRadius="borderRadius0"
          style={{ width: "10%" }}
        />
      </ProgressBar>
      <ProgressBarLabel
        disabled
        htmlFor="task"
        valueLabel={
          <Text as="span" color="colorTextError">
            Half
          </Text>
        }
      >
        Review
      </ProgressBarLabel>
    </>,
  );

  expect(bar.classList.contains("task")).toBe(true);
  expect(computed(bar, "opacity")).toBe("0.8");
  await page.viewport(390, 500);
  expect(bar.clientHeight).toBe(12);
  await page.viewport(640, 500);
  expect(bar.clientHeight).toBe(16);
  const fill = bar.firstElementChild!;
  expect(fill.clientWidth).toBe(bar.clientWidth / 2);
  expect(computed(fill, "background-color")).toBe(
    resolve("color", lightTheme.backgroundColors.colorBackgroundBrand),
  );
  expect(computed(fill, "border-radius")).toBe("0px");
  expect(computed(page.getByText("Half").element(), "color")).toBe(
    resolve("color", lightTheme.textColors.colorTextError),
  );
});

test("hidden wins over display on both parts", () => {
  render(
    <>
      <ProgressBarLabel display="flex" hidden htmlFor="file" valueLabel="30%">
        File
      </ProgressBarLabel>
      <ProgressBar display="block" hidden id="file" value={30} />
    </>,
  );
  expect(document.querySelectorAll("[hidden]")).toHaveLength(2);

  for (const part of document.querySelectorAll("[hidden]")) {
    expect(computed(part, "display")).toBe("none");
  }
});

test("reduced motion stops the fill transition", async () => {
  const fill = render(<ProgressBar aria-label="Review" value={40} />).firstElementChild!;
  expect(computed(fill, "transition-property")).toBe("width");

  try {
    await cdp().send("Emulation.setEmulatedMedia", {
      features: [{ name: "prefers-reduced-motion", value: "reduce" }],
    });
    expect(computed(fill, "transition-duration")).toBe("0s");
  } finally {
    await cdp().send("Emulation.setEmulatedMedia", { features: [] });
  }
});

test.each([0, 100])("custom fills keep state colors and width at %s percent", (value) => {
  const bar = render(
    <ProgressBar aria-label="Upload" disabled element="PROGGER" hasError value={value}>
      <ProgressBarFill borderRadius="borderRadius0" style={{ width: "20%" }} />
    </ProgressBar>,
  );

  const fill = bar.firstElementChild!;
  expect(bar.getAttribute("data-paste-element")).toBe("PROGGER");
  expect(fill.getAttribute("data-paste-element")).toBe("PROGGER_FILL");
  expect(fill.clientWidth).toBe(value === 0 ? 0 : bar.clientWidth);
  expect(computed(fill, "background-color")).toBe(
    resolve("color", lightTheme.backgroundColors.colorBackgroundError),
  );
});
