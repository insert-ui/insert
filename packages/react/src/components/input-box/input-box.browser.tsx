import { createRef } from "react";
import { expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { lightTheme } from "../../tokens/index.ts";
import {
  InputBox,
  InputChevronWrapper,
  Prefix,
  Suffix,
  getInputChevronIconColor,
} from "./index.ts";

const { backgroundColors, boxShadows } = lightTheme;

for (const variant of ["default", "inverse"] as const) {
  const inverse = variant === "inverse";
  const normal = inverse ? "shadowBorderInverse" : "shadowBorder";
  const background = inverse ? "colorBackgroundInverse" : "colorBackgroundWeakest";

  const states = [
    { background, name: "editable", props: {}, shadow: normal },
    {
      background,
      name: "invalid",
      props: { hasError: true },
      shadow: inverse ? "shadowBorderErrorWeak" : "shadowBorderError",
    },
    {
      background: inverse ? "colorBackgroundInverseStrong" : "colorBackground",
      name: "read-only",
      props: { hasError: true, readOnly: true },
      shadow: normal,
    },
    {
      background: inverse ? "colorBackgroundInverse" : "colorBackground",
      name: "disabled",
      props: { disabled: true, hasError: true, readOnly: true },
      shadow: inverse ? "shadowBorderInverseWeaker" : "shadowBorderWeak",
    },
    { background: null, name: "hidden", props: { disabled: true, type: "hidden" }, shadow: null },
  ] as const;

  for (const state of states) {
    test(variant + " " + state.name, async () => {
      const frame = render(
        <InputBox variant={variant} {...state.props} insertAfter="USD" insertBefore="$">
          <input
            aria-label="Amount"
            disabled={"disabled" in state.props}
            readOnly={"readOnly" in state.props}
            type={"type" in state.props ? state.props.type : "text"}
          />
        </InputBox>,
      );

      expect(computed(frame, "background-color")).toBe(
        state.background
          ? resolve("background-color", backgroundColors[state.background])
          : "rgba(0, 0, 0, 0)",
      );
      expect(computed(frame, "box-shadow")).toBe(
        state.shadow ? resolve("box-shadow", boxShadows[state.shadow]) : "none",
      );
      expect(frame.firstElementChild?.textContent).toBe("$");
      expect(frame.lastElementChild?.textContent).toBe("USD");

      if (!("disabled" in state.props)) {
        await userEvent.hover(frame);
        await userEvent.keyboard("{Tab}");
        await expect.element(page.getByRole("textbox", { name: "Amount" })).toHaveFocus();
        expect(computed(frame, "outline-style")).toBe("solid");
        await expect
          .poll(() => computed(frame, "box-shadow"))
          .toBe(
            resolve(
              "box-shadow",
              inverse ? boxShadows.shadowFocusInverse : boxShadows.shadowFocusShadowBorder,
            ),
          );
      }
    });
    test(variant + " " + state.name + " accepts style overrides", () => {
      const frame = render(
        <InputBox
          variant={variant}
          {...state.props}
          backgroundColor="colorBackgroundBody"
          boxShadow="shadowFocus"
          className="amount"
          style={{ width: 180 }}
        >
          <input aria-label="Amount" />
        </InputBox>,
      );

      expect(computed(frame, "background-color")).toBe(
        resolve("background-color", backgroundColors.colorBackgroundBody),
      );
      expect(computed(frame, "box-shadow")).toBe(resolve("box-shadow", boxShadows.shadowFocus));
      expect(frame.classList.contains("amount")).toBe(true);
      expect(computed(frame, "width")).toBe("180px");
    });
  }

  test(variant + " chevron reflects the field state and passes clicks through", () => {
    const arrow = createRef<HTMLDivElement>();
    render(
      <InputBox disabled variant={variant}>
        <select aria-label="Region" disabled>
          <option>Europe</option>
        </select>
        <InputChevronWrapper ref={arrow}>⌄</InputChevronWrapper>
      </InputBox>,
    );
    expect(computed(arrow.current!, "pointer-events")).toBe("none");
    expect(computed(arrow.current!, "right")).toBe(resolve("right", lightTheme.spacings.space30));
    expect(computed(arrow.current!, "background-color")).toBe(
      resolve(
        "background-color",
        inverse ? backgroundColors.colorBackgroundInverse : backgroundColors.colorBackground,
      ),
    );
    expect(getInputChevronIconColor(variant)).toBe(
      inverse ? "colorTextIconInverse" : "colorTextIcon",
    );

    for (const color of [
      getInputChevronIconColor(variant, true),
      getInputChevronIconColor(variant, false, true),
    ]) {
      expect(color).toBe(inverse ? "colorTextInverseWeakest" : "colorTextWeaker");
    }
  });
}

test("native controls own focus, accessible names and submitted values", async () => {
  const frame = createRef<HTMLDivElement>();
  const prefix = createRef<HTMLDivElement>();
  const suffix = createRef<HTMLDivElement>();
  let values: FormData | undefined;
  render(
    <form
      onSubmit={(event) => {
        event.preventDefault();
        values = new FormData(event.currentTarget);
      }}
    >
      <InputBox disabled>
        <input aria-label="Discount" defaultValue="10" disabled name="discount" />
      </InputBox>
      <label htmlFor="rate">Rate</label>
      <InputBox hasError ref={frame} type="text">
        <Prefix padding="space0" ref={prefix}>
          $
        </Prefix>
        <input aria-invalid="true" id="rate" name="rate" />
        <Suffix padding="space0" ref={suffix}>
          USD
        </Suffix>
      </InputBox>
      <InputBox readOnly>
        <textarea aria-label="Note" defaultValue="Fixed" name="note" readOnly />
      </InputBox>
      <InputBox>
        <select aria-label="Plan" name="plan">
          <option>Basic</option>
          <option>Pro</option>
        </select>
      </InputBox>
      <InputBox type="hidden">
        <input name="id" type="hidden" value="123" />
      </InputBox>
      <button type="submit">Save</button>
    </form>,
  );
  expect(frame.current?.tagName).toBe("DIV");

  for (const attr of ["type", "disabled", "readonly", "aria-invalid", "haserror"]) {
    expect(frame.current?.hasAttribute(attr)).toBe(false);
  }

  expect(prefix.current?.textContent).toBe("$");
  expect(suffix.current?.textContent).toBe("USD");

  for (const ref of [prefix, suffix]) {
    expect(computed(ref.current!, "padding")).toBe("0px");
  }

  await userEvent.keyboard("{Tab}");
  const rate = page.getByRole("textbox", { name: "Rate" });
  await expect.element(rate).toHaveFocus();
  await expect.element(rate).toHaveAttribute("aria-invalid", "true");
  await userEvent.keyboard("25{Tab}");
  await expect.element(page.getByRole("textbox", { name: "Note" })).toHaveFocus();
  await userEvent.keyboard("x{Tab}");
  await expect.element(page.getByRole("combobox", { name: "Plan" })).toHaveFocus();
  await userEvent.keyboard("{ArrowDown}{Tab}{Enter}");
  expect(Object.fromEntries(values!)).toEqual({
    id: "123",
    note: "Fixed",
    plan: "Pro",
    rate: "25",
  });
});

test("zero keeps the same padding as other numeric affixes", () => {
  const frame = render(
    <InputBox insertAfter={0} insertBefore={0}>
      <input aria-label="Score" />
    </InputBox>,
  );

  for (const part of [frame.firstElementChild, frame.lastElementChild]) {
    expect(part?.textContent).toBe("0");
    expect(computed(part!, "padding")).toBe(resolve("padding", lightTheme.spacings.space30));
  }
});

test("conditional affixes leave no space when empty", () => {
  const frame = render(
    <InputBox insertAfter="" insertBefore={false}>
      <input aria-label="Score" />
    </InputBox>,
  );

  expect(frame.childNodes).toHaveLength(1);
});

test("inverse errors stay red on hover until the control receives focus", async () => {
  const frame = render(
    <InputBox hasError variant="inverse">
      <input aria-invalid="true" aria-label="Amount" />
    </InputBox>,
  );

  await userEvent.hover(page.getByRole("textbox", { name: "Amount" }));
  await Promise.all(frame.getAnimations().map(({ finished }) => finished));
  expect(computed(frame, "box-shadow")).toBe(
    resolve("box-shadow", boxShadows.shadowBorderErrorWeak),
  );

  await userEvent.keyboard("{Tab}");
  await expect.element(page.getByRole("textbox", { name: "Amount" })).toHaveFocus();
  await expect
    .poll(() => computed(frame, "box-shadow"))
    .toBe(resolve("box-shadow", boxShadows.shadowFocusInverse));
});
