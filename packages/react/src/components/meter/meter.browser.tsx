import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { lightTheme } from "../../tokens/index.ts";
import { Text } from "../text/index.ts";
import { Meter, MeterFill, MeterLabel } from "./index.ts";

test("the visible label names the measurement without repeating the value", () => {
  const meter = render(
    <>
      <MeterLabel htmlFor="disk" valueLabel="30 GB">
        Disk usage
      </MeterLabel>
      <Meter
        aria-describedby="hint"
        aria-valuetext="30 GB"
        data-target
        id="disk"
        maxLabel="60 GB"
        maxValue={60}
        minLabel="20 GB"
        minValue={20}
        value={30}
      />
      <span id="hint">Includes backups.</span>
    </>,
  );

  expect(meter).toHaveRole("meter");
  expect(meter).toHaveAttribute("data-paste-element", "METER");
  expect(meter.previousElementSibling).toHaveAttribute("data-paste-element", "METER_LABEL_WRAPPER");
  expect(meter).toHaveAccessibleName("Disk usage");
  expect(meter).toHaveAccessibleDescription("Includes backups.");
  expect(meter).toHaveAttribute("aria-valuetext", "30 GB");
  expect(meter).toHaveAttribute("aria-valuemin", "20");
  expect(meter).toHaveAttribute("aria-valuemax", "60");
  expect(meter).toHaveAttribute("aria-valuenow", "30");
  expect(meter).not.toHaveAttribute("tabindex");
  expect(page.getByText("30 GB").element()).toBeVisible();
  expect(page.getByText("20 GB").element()).toBeVisible();
  const track = meter.firstElementChild!;
  expect(computed(track, "height")).toBe("10px");
  expect(computed(track, "background-color")).toBe(
    resolve("background-color", lightTheme.backgroundColors.colorBackgroundStrong),
  );
  const fill = track.firstElementChild!;
  expect(computed(fill, "background-color")).toBe(
    resolve("background-color", lightTheme.backgroundColors.colorBackgroundPrimaryStronger),
  );
  expect(fill.getBoundingClientRect().width).toBeCloseTo(
    track.getBoundingClientRect().width / 4,
    1,
  );
});

test.each([
  [undefined, 0],
  [-5, 0],
  [75, 75],
  [100, 100],
  [120, 100],
] as const)("value %s stays within the default range", (value, expected) => {
  const meter = render(<Meter aria-label="Storage" id="storage" value={value} />);
  expect(meter).toHaveAccessibleName("Storage");
  expect(meter).not.toHaveAttribute("aria-labelledby");
  expect(meter).toHaveAttribute("aria-valuemin", "0");
  expect(meter).toHaveAttribute("aria-valuemax", "100");
  expect(meter).toHaveAttribute("aria-valuenow", String(expected));
  expect(meter).toHaveAttribute("aria-valuetext", `${expected}%`);
  expect(meter.firstElementChild!.firstElementChild!.getBoundingClientRect().width).toBeCloseTo(
    (meter.getBoundingClientRect().width * expected) / 100,
    1,
  );
});

test("a separate name and single endpoints stay aligned", () => {
  const meter = render(
    <>
      <span id="name">Quota</span>
      <Meter aria-labelledby="name" data-target id="low" minLabel="None" />
      <Meter aria-label="Capacity" id="high" maxLabel="Full" />
    </>,
  );

  expect(meter).toHaveAccessibleName("Quota");
  const high = meter.nextElementSibling!;
  expect(meter.lastElementChild!.firstElementChild!.getBoundingClientRect().left).toBe(
    meter.getBoundingClientRect().left,
  );
  expect(high.lastElementChild!.firstElementChild!.getBoundingClientRect().right).toBeCloseTo(
    high.getBoundingClientRect().right,
    1,
  );
});

test("hidden suppresses both the label and reading with display overrides", () => {
  const label = render(
    <>
      <MeterLabel display="flex" hidden htmlFor="hidden" valueLabel="20%">
        Used
      </MeterLabel>
      <Meter display="block" hidden id="hidden" value={20} />
    </>,
  );

  expect(label).not.toBeVisible();
  expect(label.nextElementSibling).not.toBeVisible();
});

test("both parts forward refs, events and style overrides", async () => {
  const label = createRef<HTMLDivElement>();
  const meter = createRef<HTMLDivElement>();
  const enter = vi.fn();
  const click = vi.fn();

  const root = render(
    <>
      <MeterLabel
        className="caption"
        htmlFor="used"
        onClick={click}
        ref={label}
        valueLabel={
          <Text as="span" color="colorTextError">
            50%
          </Text>
        }
      >
        Used
      </MeterLabel>
      <Meter
        className="amount"
        element="CUSTOM"
        id="used"
        marginTop={["space20", "space40"]}
        maxLabel="High"
        minLabel="Low"
        onMouseEnter={enter}
        ref={meter}
        style={{ position: "static" }}
        value={50}
      >
        <MeterFill
          backgroundColor={["colorBackgroundDestructiveStrong", "colorBackgroundPrimaryStronger"]}
          style={{ width: "200%" }}
        />
      </Meter>
    </>,
  );

  expect(label.current).toBe(root.firstElementChild);
  expect(label.current).toHaveClass("caption");
  expect(meter.current).toBe(root.nextElementSibling);
  const bar = meter.current!;
  expect(bar).toHaveClass("amount");
  expect(computed(bar, "position")).toBe("static");
  expect(bar).toHaveAttribute("data-paste-element", "CUSTOM");
  const clip = bar.firstElementChild!.firstElementChild!;
  expect(clip).toHaveAttribute("data-paste-element", "CUSTOM_FILL");
  expect(computed(clip, "overflow")).toBe("hidden");
  expect(clip.getBoundingClientRect().width).toBeCloseTo(bar.getBoundingClientRect().width / 2, 1);
  expect(computed(page.getByText("50%").element(), "color")).toBe(
    resolve("color", lightTheme.textColors.colorTextError),
  );
  await userEvent.click(label.current!);
  enter.mockClear();
  await userEvent.hover(bar);
  expect(click).toHaveBeenCalledOnce();
  expect(enter).toHaveBeenCalledOnce();

  for (const [width, space] of [
    [399, lightTheme.spacings.space20],
    [400, lightTheme.spacings.space40],
  ] as const) {
    await page.viewport(width, 600);

    const color =
      width === 399
        ? lightTheme.backgroundColors.colorBackgroundDestructiveStrong
        : lightTheme.backgroundColors.colorBackgroundPrimaryStronger;

    expect(computed(clip.firstElementChild!, "background-color")).toBe(
      resolve("background-color", color),
    );
    expect(computed(bar, "margin-top")).toBe(resolve("margin-top", space));
  }
});
