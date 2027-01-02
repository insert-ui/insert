import { createRef } from "react";
import { I18nProvider } from "react-aria-components";
import { expect, expectTypeOf, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { lightTheme } from "../../tokens/index.ts";
import { Label } from "../label/index.ts";
import {
  Slider,
  SliderFill,
  SliderThumb,
  SliderTrack,
  SliderRangeLabel,
  type SliderProps,
  type SliderThumbProps,
  type SliderTrackProps,
  type SliderRangeLabelProps,
  type SliderFillProps,
} from "./index.ts";

const colors = lightTheme.backgroundColors;

function focusRing(thumb: Element) {
  return getComputedStyle(thumb, "::after");
}

test("visible or potentially visible endpoints require both translated labels", () => {
  type Field = { id: string };

  type Labels = { i18nMaxRangeLabel: string; i18nMinRangeLabel: string };

  expectTypeOf<Field>().not.toExtend<SliderProps>();
  expectTypeOf<
    Field & { hideRangeLabels: false; i18nMinRangeLabel: string }
  >().not.toExtend<SliderProps>();
  expectTypeOf<
    Field & { hideRangeLabels: boolean; i18nMaxRangeLabel: string }
  >().not.toExtend<SliderProps>();
  expectTypeOf<Field & { hideRangeLabels: boolean } & Labels>().toExtend<SliderProps>();
  expectTypeOf<Field & { hideRangeLabels: true }>().toExtend<SliderProps>();
});

test("the label focuses one range input and keys update its form value", async () => {
  const ref = createRef<HTMLInputElement>();
  const focus = vi.fn();
  const change = vi.fn();
  const end = vi.fn();

  const form = render(
    <form>
      <Label htmlFor="gain-0">Gain</Label>
      <Slider
        i18nMaxRangeLabel="Maximum value:"
        i18nMinRangeLabel="Minimum value:"
        id="gain-0"
        name="gain"
        onChange={change}
        onChangeEnd={end}
        onFocus={focus}
        ref={ref}
      />
    </form>,
  );

  const field = page.getByRole("slider", { name: "Gain" });
  expect(form.querySelectorAll("input")).toHaveLength(1);
  expect(field.element()).toBe(ref.current);
  expect(ref.current?.value).toBe("0");
  await page.getByText("Gain").click();
  await expect.element(field).toHaveFocus();
  expect(focus).toHaveBeenCalledOnce();
  await userEvent.keyboard("{ArrowRight}");
  expect(change).toHaveBeenCalledWith(1);
  expect(end).toHaveBeenCalledExactlyOnceWith(1);
  await userEvent.keyboard("{PageUp}");
  expect(ref.current?.value).toBe("11");
  await userEvent.keyboard("{End}");
  expect(new FormData(document.forms[0]!).get("gain")).toBe("100");
  await userEvent.keyboard("{Home}");
  expect(ref.current?.value).toBe("0");
});

test("controlled percentages describe errors and translate both limits", async () => {
  const change = vi.fn();

  const root = render(
    <>
      <Slider
        aria-describedby="hint"
        aria-labelledby="name"
        data-target
        hasError
        i18nMaxRangeLabel="Haut"
        i18nMinRangeLabel="Bas"
        id="volume"
        maxValue={0.8}
        minValue={0.5}
        numberFormatter={new Intl.NumberFormat("en", { style: "percent" })}
        onChange={change}
        step={0.01}
        value={0.55}
      />
      <span id="name">Volume</span>
      <span id="hint">Increase the volume</span>
    </>,
  );

  const field = page.getByRole("slider", { name: "Volume" });
  await expect.element(field).toHaveAccessibleDescription("Increase the volume");
  await expect.element(field).toHaveAttribute("aria-valuetext", "55%");
  await expect.element(field).toHaveAttribute("aria-invalid", "true");
  await userEvent.hover(page.getByText("Increase the volume"));
  expect(root.textContent).toBe("Bas 50%Haut 80%");

  for (const prefix of ["Bas", "Haut"]) {
    const label = page.getByText(prefix, { exact: true }).element();
    expect(computed(label, "clip-path")).toBe("inset(50%)");
    expect(label.closest('[aria-hidden="true"], [hidden]')).toBeNull();
  }

  await expect.element(page.getByText("Bas 50%", { exact: true })).toBeVisible();
  await expect.element(page.getByText("Haut 80%", { exact: true })).toBeVisible();
  await userEvent.tab();
  await userEvent.keyboard("{ArrowDown}");
  expect(change).toHaveBeenCalledWith(0.54);
  await expect.element(field).toHaveValue("0.55");
  const thumb = root.querySelector('[data-paste-element="SLIDER_THUMB"]')!;
  expect(computed(thumb, "background-color")).toBe(
    resolve("background-color", colors.colorBackgroundError),
  );
  await userEvent.hover(thumb);
  expect(computed(thumb, "background-color")).toBe(
    resolve("background-color", colors.colorBackgroundErrorStrong),
  );
});

test("track clicks move the thumb and focus follows it", async () => {
  const root = render(
    <Slider
      aria-label="Players"
      className="players"
      element="PLAYERS"
      hideRangeLabels
      id="count"
      step={25}
      style={{ width: "200px" }}
      width={["size20", "size30"]}
    />,
  );

  expect(root.textContent).toBe("");
  expect(root.classList.contains("players")).toBe(true);
  expect(computed(root, "width")).toBe("200px");
  const track = root.querySelector('[data-paste-element="PLAYERS_TRACK_CONTAINER"]')!;
  const thumb = root.querySelector('[data-paste-element="PLAYERS_THUMB"]')!;
  const fill = root.querySelector('[data-paste-element="PLAYERS_TRACK_FILL"]')!;
  expect(computed(thumb, "width")).toBe("20px");
  await userEvent.hover(track);
  expect(computed(thumb, "background-color")).toBe(
    resolve("background-color", colors.colorBackgroundPrimary),
  );
  await userEvent.click(track);
  const field = page.getByRole("slider", { name: "Players" });
  await expect.element(field).toHaveFocus();
  await expect.element(field).toHaveValue("50");
  expect(computed(fill, "width")).toBe("88px");
  expect(focusRing(thumb).boxShadow).toBe(resolve("box-shadow", lightTheme.boxShadows.shadowFocus));
  await userEvent.keyboard("{ArrowLeft}");
  expect(computed(fill, "width")).toBe("44px");
});

test("disabled fields skip focus and hidden overrides display", async () => {
  const change = vi.fn();

  const root = render(
    <>
      <Slider
        aria-label="Disabled"
        disabled
        hasError
        i18nMaxRangeLabel="Maximum value:"
        i18nMinRangeLabel="Minimum value:"
        id="off"
        onChange={change}
      />
      <Slider
        aria-label="Hidden"
        display="grid"
        hidden
        i18nMaxRangeLabel="Maximum value:"
        i18nMinRangeLabel="Minimum value:"
        id="hidden"
      />
      <button type="button">Next</button>
    </>,
  );

  await userEvent.click(root.firstElementChild!);
  await userEvent.tab();
  await expect.element(page.getByRole("button")).toHaveFocus();
  expect(change).not.toHaveBeenCalled();
  expect(computed(root.nextElementSibling!, "display")).toBe("none");
  expect(
    computed(root.querySelector('[data-paste-element="SLIDER_THUMB"]')!, "background-color"),
  ).toBe(resolve("background-color", colors.colorBackgroundStrong));
});

test("right-to-left locales put the minimum on the right and increase to the left", async () => {
  const root = render(
    <I18nProvider locale="ar">
      <Slider
        aria-label="المقياس"
        i18nMaxRangeLabel="الحد الأقصى"
        i18nMinRangeLabel="الحد الأدنى"
        id="scale"
        step={25}
        style={{ width: "200px" }}
      />
    </I18nProvider>,
  );

  await userEvent.tab();
  await userEvent.keyboard("{ArrowLeft}");
  await expect.element(page.getByRole("slider")).toHaveValue("25");
  const fill = root.querySelector('[data-paste-element="SLIDER_TRACK_FILL"]')!;
  expect(fill.getBoundingClientRect().left - root.getBoundingClientRect().left).toBe(144);
});

test("custom parts keep token categories, one input and right-to-left interaction", async () => {
  type WrongBackground = { backgroundColor: "colorText" };

  expectTypeOf<WrongBackground>().not.toExtend<SliderTrackProps>();
  expectTypeOf<WrongBackground>().not.toExtend<SliderFillProps>();
  expectTypeOf<WrongBackground>().not.toExtend<SliderThumbProps>();
  expectTypeOf<{ color: "colorBackgroundStrong" }>().not.toExtend<SliderRangeLabelProps>();

  const ref = createRef<HTMLInputElement>();

  const root = render(
    <I18nProvider locale="ar">
      <Slider
        aria-label="المقياس"
        i18nMaxRangeLabel="الأقصى"
        i18nMinRangeLabel="الأدنى"
        id="custom"
        maxLabel={<SliderRangeLabel className="maximum" fontWeight="fontWeightBold" />}
        minLabel={<SliderRangeLabel className="minimum" style={{ fontSize: "19px" }} />}
        ref={ref}
        step={25}
        thumb={
          <SliderThumb
            borderRadius="borderRadius0"
            className="handle"
            height="sizeBase60"
            width={["sizeBase60", "sizeBase80"]}
          />
        }
        track={<SliderTrack className="bar" height="sizeBase20" />}
        trackFill={<SliderFill backgroundColor="colorBackgroundSuccess" className="selected" />}
      />
    </I18nProvider>,
  );

  const bar = root.querySelector(".bar")!;
  const handle = root.querySelector(".handle")!;
  const fill = root.querySelector(".selected")!;
  expect(root.querySelectorAll("input")).toHaveLength(1);
  expect(computed(bar, "height")).toBe("8px");
  expect(computed(handle, "border-radius")).toBe("0px");
  expect(computed(handle, "width")).toBe(window.innerWidth >= 400 ? "32px" : "24px");
  expect(computed(fill, "background-color")).toBe(
    resolve("background-color", colors.colorBackgroundSuccess),
  );
  expect(computed(root.querySelector(".minimum")!, "font-size")).toBe("19px");
  expect(computed(root.querySelector(".maximum")!, "font-weight")).toBe("700");
  expect(root.textContent).toContain("الأدنى 0");
  expect(root.textContent).toContain("الأقصى 100");
  await userEvent.click(bar);
  expect(document.activeElement).toBe(ref.current);
  expect(ref.current?.value).toBe("50");
  expect(focusRing(handle).boxShadow).toBe(
    resolve("box-shadow", lightTheme.boxShadows.shadowFocus),
  );
  await userEvent.keyboard("{ArrowLeft}");
  expect(ref.current?.value).toBe("75");
  expect(fill.getBoundingClientRect().width).toBeCloseTo(
    bar.getBoundingClientRect().width * 0.75,
    1,
  );
  expect(fill.getBoundingClientRect().right).toBe(bar.getBoundingClientRect().right);
});

test("Tab paints the theme ring outside clipped thumbs with and without custom shadows", async () => {
  const thumbRef = createRef<HTMLDivElement>();

  const root = render(
    <div>
      <style>{".square { border-radius: 0; border: 2px solid transparent }"}</style>
      <Slider
        aria-label="Volume"
        hideRangeLabels
        id="volume"
        thumb={<SliderThumb boxShadow="shadowBorder" className="round" overflow="hidden" />}
      />
      <Slider
        aria-label="Scale"
        hideRangeLabels
        id="scale"
        thumb={
          <SliderThumb
            className="square"
            height="sizeBase80"
            overflow="hidden"
            position="relative"
            ref={thumbRef}
            style={{ boxShadow: "0 1px 2px red" }}
            width="sizeBase80"
          />
        }
      />
      <Slider
        aria-label="Brightness"
        hideRangeLabels
        id="brightness"
        thumb={<SliderThumb className="plain" overflow="hidden" />}
      />
      <button type="button">Next</button>
    </div>,
  );

  const round = root.querySelector(".round")!;
  const square = root.querySelector(".square")!;
  const plain = root.querySelector(".plain")!;
  const customFocus = "0 0 0 4px rgb(194 65 12 / 0.8)";
  root.setAttribute("style", `--box-shadows-shadow-focus: ${customFocus}`);
  const ring = resolve("box-shadow", customFocus);
  const border = resolve("box-shadow", lightTheme.boxShadows.shadowBorder);
  const inline = resolve("box-shadow", "0 1px 2px red");

  expect(computed(round, "box-shadow")).toBe(border);
  expect(computed(square, "box-shadow")).toBe(inline);
  await userEvent.tab();
  await expect.element(page.getByRole("slider", { name: "Volume" })).toHaveFocus();
  expect(focusRing(round).boxShadow).toBe(ring);
  expect(focusRing(round).borderRadius).toBe(computed(round, "border-radius"));
  expect(focusRing(round).width).toBe(computed(round, "width"));
  expect(computed(round, "position")).toBe("static");
  expect(computed(round, "box-shadow")).toBe(border);
  await userEvent.tab();
  await expect.element(page.getByRole("slider", { name: "Scale" })).toHaveFocus();
  expect(focusRing(round).boxShadow).toBe("none");
  expect(root.querySelectorAll(".square")).toHaveLength(1);
  expect(thumbRef.current).toBe(square);
  expect(computed(square, "border-radius")).toBe("0px");
  expect(focusRing(square).boxShadow).toBe(ring);
  expect(focusRing(square).borderRadius).toBe(computed(square, "border-radius"));
  expect(focusRing(square).width).toBe(computed(square, "width"));
  expect(computed(square, "position")).toBe("relative");
  expect(computed(square, "overflow")).toBe("hidden");
  expect(computed(square, "box-shadow")).toBe(inline);
  await userEvent.tab();
  expect(focusRing(plain).boxShadow).toBe(ring);
  expect(focusRing(plain).outlineStyle).toBe("solid");
  expect(focusRing(square).boxShadow).toBe("none");
  expect(computed(square, "box-shadow")).toBe(inline);
});
