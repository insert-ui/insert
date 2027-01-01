import { createRef } from "react";
import { I18nProvider } from "react-aria-components";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { lightTheme } from "../../tokens/index.ts";
import { Label } from "../label/index.ts";
import { Slider } from "./index.ts";

const colors = lightTheme.backgroundColors;

test("the label focuses one range input and keys update its form value", async () => {
  const ref = createRef<HTMLInputElement>();
  const focus = vi.fn();
  const change = vi.fn();
  const end = vi.fn();

  const form = render(
    <form>
      <Label htmlFor="gain-0">Gain</Label>
      <Slider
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
  expect(root.textContent).toBe("Bas50%Haut80%");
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
  expect(computed(thumb, "box-shadow")).not.toBe("none");
  await userEvent.keyboard("{ArrowLeft}");
  expect(computed(fill, "width")).toBe("44px");
});

test("disabled fields skip focus and hidden overrides display", async () => {
  const change = vi.fn();

  const root = render(
    <>
      <Slider aria-label="Disabled" disabled hasError id="off" onChange={change} />
      <Slider aria-label="Hidden" display="grid" hidden id="hidden" />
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
      <Slider aria-label="Scale" id="scale" step={25} style={{ width: "200px" }} />
    </I18nProvider>,
  );

  await userEvent.tab();
  await userEvent.keyboard("{ArrowLeft}");
  await expect.element(page.getByRole("slider")).toHaveValue("25");
  const fill = root.querySelector('[data-paste-element="SLIDER_TRACK_FILL"]')!;
  expect(fill.getBoundingClientRect().left - root.getBoundingClientRect().left).toBe(144);
});
