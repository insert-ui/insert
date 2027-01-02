import { createRef } from "react";
import { Checkbox } from "react-aria-components";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { lightTheme, darkTheme } from "../../tokens/index.ts";
import {
  BaseRadioCheckboxControl,
  BaseRadioCheckboxHelpText,
  BaseRadioCheckboxLabel,
  BaseRadioCheckboxLabelText,
} from "./index.ts";

test("the native field owns its name, description, keyboard focus and submitted value", async () => {
  const label = createRef<HTMLLabelElement>();
  const control = createRef<HTMLSpanElement>();
  const text = createRef<HTMLSpanElement>();
  const help = createRef<HTMLSpanElement>();
  const click = vi.fn();
  render(
    <form>
      <input aria-describedby="aide" id="sms" name="canal" type="checkbox" value="sms" />
      <BaseRadioCheckboxLabel htmlFor="sms" i18nOptionalLabel="(facultatif)" optional ref={label}>
        <BaseRadioCheckboxControl onClick={click} ref={control} transition="none">
          ✓
        </BaseRadioCheckboxControl>
        <BaseRadioCheckboxLabelText ref={text}>Recevoir les SMS</BaseRadioCheckboxLabelText>
      </BaseRadioCheckboxLabel>
      <BaseRadioCheckboxHelpText helpTextId="aide" ref={help}>
        Un message par jour.
      </BaseRadioCheckboxHelpText>
    </form>,
  );
  const field = page.getByRole("checkbox", { exact: true, name: "Recevoir les SMS (facultatif)" });
  await expect.element(field).toHaveAccessibleDescription("Un message par jour.");
  expect(label.current).toHaveAttribute("data-paste-element", "LABEL");
  expect(control.current).toHaveAttribute("data-paste-element", "BASE_RADIO_CHECKBOX_CONTROL");
  expect(text.current).toHaveAttribute("data-paste-element", "BASE_RADIO_CHECKBOX_LABEL_TEXT");
  expect(help.current).toHaveAttribute(
    "data-paste-element",
    "BASE_RADIO_CHECKBOX_HELP_TEXT_WRAPPER",
  );
  expect(help.current!.firstElementChild).toHaveAttribute("data-paste-element", "HELP_TEXT");
  expect(computed(help.current!, "margin-inline-start")).toBe("24px");
  expect(computed(label.current!, "margin-bottom")).toBe("0px");
  expect(computed(control.current!, "width")).toBe("16px");
  await userEvent.tab();
  await expect.element(field).toHaveFocus();
  expect(computed(control.current!, "box-shadow")).not.toBe("none");
  await userEvent.keyboard("[Space]");
  expect(new FormData(document.forms[0]!).get("canal")).toBe("sms");
  await userEvent.click(control.current!);
  expect(click).toHaveBeenCalledOnce();
  expect(new FormData(document.forms[0]!).has("canal")).toBe(false);
});

for (const [name, theme] of Object.entries({ dark: darkTheme, light: lightTheme })) {
  test("native states in " + name, async () => {
    const mark = render(
      <div data-panda-theme={name}>
        <input id="all" type="checkbox" />
        <BaseRadioCheckboxLabel htmlFor="all">
          <BaseRadioCheckboxControl data-target="" transition="none">
            −
          </BaseRadioCheckboxControl>
          All
        </BaseRadioCheckboxLabel>
      </div>,
    );

    const input = document.querySelector("input")!;
    await userEvent.unhover(mark);

    const background = (color: keyof typeof theme.backgroundColors) =>
      expect(computed(mark, "background-color")).toBe(
        resolve("background-color", theme.backgroundColors[color]),
      );

    background("colorBackgroundBody");
    await userEvent.tab();
    expect(computed(mark, "outline-color")).toBe(
      resolve("outline-color", theme.borderColors.colorBorderPrimaryStrong),
    );
    await userEvent.keyboard("[Space>]");
    background("colorBackgroundPrimaryStronger");
    await userEvent.keyboard("[/Space]");
    background("colorBackgroundPrimary");
    await userEvent.hover(mark);
    background("colorBackgroundPrimaryStronger");
    input.ariaInvalid = "true";
    background("colorBackgroundErrorStronger");
    await userEvent.unhover(mark);
    background("colorBackgroundError");
    input.disabled = true;
    background("colorBackground");
    input.checked = false;
    input.ariaInvalid = "false";
    input.disabled = false;
    input.indeterminate = true;
    input.ariaChecked = "mixed";
    background("colorBackgroundPrimary");
    input.ariaInvalid = "true";
    background("colorBackgroundError");
    await userEvent.hover(mark);
    background("colorBackgroundErrorStronger");
    input.disabled = true;
    background("colorBackground");
  });
}

test("React Aria supplies focus and selection through the enclosing label", async () => {
  const mark = render(
    <Checkbox name="channel" value="email">
      {({ isSelected }) => (
        <>
          <BaseRadioCheckboxControl data-target="" transition="none">
            {isSelected ? "✓" : ""}
          </BaseRadioCheckboxControl>
          <BaseRadioCheckboxLabelText>Email</BaseRadioCheckboxLabelText>
        </>
      )}
    </Checkbox>,
  );

  await userEvent.unhover(mark);
  await userEvent.tab();
  expect(computed(mark, "box-shadow")).not.toBe("none");
  await userEvent.keyboard("[Space]");
  expect(mark.textContent).toBe("✓");
  expect(computed(mark, "background-color")).toBe(
    resolve("background-color", lightTheme.backgroundColors.colorBackgroundPrimary),
  );
});

test("radio arrows change the submitted value and move the marker", async () => {
  render(
    <form>
      {["daily", "weekly"].map((value) => (
        <div key={value}>
          <input id={value} name="schedule" type="radio" value={value} />
          <BaseRadioCheckboxLabel htmlFor={value}>
            <BaseRadioCheckboxControl
              _boxChild={{ visibility: "hidden" }}
              _checkedSiblingAndBoxChild={{ visibility: "visible" }}
              type="radio"
            >
              <span>●</span>
            </BaseRadioCheckboxControl>
            {value}
          </BaseRadioCheckboxLabel>
        </div>
      ))}
    </form>,
  );
  await userEvent.tab();
  await userEvent.keyboard("[ArrowRight]");
  await expect.element(page.getByRole("radio", { name: "weekly" })).toHaveFocus();
  expect(new FormData(document.forms[0]!).get("schedule")).toBe("weekly");
  const dots = document.querySelectorAll("[data-sibling-input] > span");
  expect(computed(dots.item(0), "visibility")).toBe("hidden");
  expect(computed(dots.item(1), "visibility")).toBe("visible");
});

test("custom hooks, style overrides and hidden reach each part", () => {
  const root = render(
    <div>
      <input defaultChecked id="choice" type="checkbox" />
      <BaseRadioCheckboxLabel element="fee" htmlFor="choice" marginBottom="space20">
        <BaseRadioCheckboxControl
          _checkedSibling={{ backgroundColor: "colorBackgroundError" }}
          className="custom"
          element="fi"
          transition="none"
        >
          ✓
        </BaseRadioCheckboxControl>
        <BaseRadioCheckboxLabelText color="colorTextSuccess" element="fo">
          Choice
        </BaseRadioCheckboxLabelText>
      </BaseRadioCheckboxLabel>
      <BaseRadioCheckboxHelpText element="fum" helpTextId="tip" style={{ marginInlineStart: 32 }}>
        Tip
      </BaseRadioCheckboxHelpText>
    </div>,
  );

  const part = (id: string) =>
    root.querySelector<HTMLElement>('[data-paste-element="' + id + '"]')!;

  expect(part("fi")).toHaveClass("custom");
  expect(computed(part("fi"), "background-color")).toBe(
    resolve("background-color", lightTheme.backgroundColors.colorBackgroundError),
  );
  expect(computed(part("fi"), "border-top-color")).toBe(
    resolve("border-color", lightTheme.borderColors.colorBorderPrimary),
  );
  expect(computed(part("fi"), "color")).toBe(
    resolve("color", lightTheme.textColors.colorTextInverse),
  );
  expect(computed(part("fo"), "color")).toBe(
    resolve("color", lightTheme.textColors.colorTextSuccess),
  );
  expect(computed(part("fee"), "margin-bottom")).toBe("4px");
  expect(computed(part("fum"), "margin-inline-start")).toBe("32px");

  for (const id of ["fi", "fo", "fee", "fum"]) {
    const node = part(id);
    node.hidden = true;
    expect(computed(node, "display")).toBe("none");
    node.hidden = false;
  }
});

test("picker hover reaches the indicator and disabled fields stay out of form data", async () => {
  const form = render(
    <form>
      <input id="site" name="site" type="radio" value="one" />
      <BaseRadioCheckboxLabel htmlFor="site">
        <BaseRadioCheckboxControl applyHoverStyles transition="none" type="radio">
          <span />
        </BaseRadioCheckboxControl>
        Site
      </BaseRadioCheckboxLabel>
      <input defaultChecked disabled id="voice" name="channel" type="checkbox" value="voice" />
      <BaseRadioCheckboxLabel disabled htmlFor="voice">
        <BaseRadioCheckboxControl applyHoverStyles disabled transition="none">
          ✓
        </BaseRadioCheckboxControl>
        Voice
      </BaseRadioCheckboxLabel>
    </form>,
  );

  const indicators = form.querySelectorAll("[data-sibling-input]");
  const border = (index: number) => computed(indicators.item(index), "border-top-color");

  expect(border(0)).toBe(
    resolve("border-color", lightTheme.borderColors.colorBorderPrimaryStronger),
  );
  await userEvent.hover(indicators.item(1));
  expect(border(1)).toBe(resolve("border-color", lightTheme.borderColors.colorBorderWeak));
  expect(new FormData(document.forms[0]!).has("channel")).toBe(false);
});

test("React Aria mixed, invalid and disabled selections use the matching fill", async () => {
  const group = render(
    <div>
      <Checkbox isIndeterminate>
        <BaseRadioCheckboxControl transition="none">−</BaseRadioCheckboxControl>
        Some
      </Checkbox>
      <Checkbox defaultSelected isInvalid>
        <BaseRadioCheckboxControl transition="none">✓</BaseRadioCheckboxControl>
        Invalid
      </Checkbox>
      <Checkbox defaultSelected isDisabled>
        <BaseRadioCheckboxControl transition="none">✓</BaseRadioCheckboxControl>
        Disabled
      </Checkbox>
    </div>,
  );

  const indicators = group.querySelectorAll("[data-sibling-input]");
  const fill = (index: number) => computed(indicators.item(index), "background-color");
  const { backgroundColors } = lightTheme;

  await userEvent.unhover(group);
  expect(fill(0)).toBe(resolve("background-color", backgroundColors.colorBackgroundPrimary));
  expect(fill(1)).toBe(resolve("background-color", backgroundColors.colorBackgroundError));
  expect(computed(indicators.item(1), "border-top-color")).toBe(
    resolve("border-color", lightTheme.borderColors.colorBorderError),
  );
  expect(fill(2)).toBe(resolve("background-color", backgroundColors.colorBackground));
  await userEvent.hover(indicators.item(1));
  expect(fill(1)).toBe(resolve("background-color", backgroundColors.colorBackgroundErrorStronger));
});

test.each(["checkbox", "radio"] as const)(
  "resting %s uses the strong border and accepts a local override",
  async (type) => {
    const root = render(
      <div>
        <input id="default" type={type} />
        <BaseRadioCheckboxLabel htmlFor="default">
          <BaseRadioCheckboxControl transition="none" type={type}>
            <span />
          </BaseRadioCheckboxControl>
          Default
        </BaseRadioCheckboxLabel>
        <input id="custom" type={type} />
        <BaseRadioCheckboxLabel htmlFor="custom">
          <BaseRadioCheckboxControl borderColor="colorBorderPrimary" transition="none" type={type}>
            <span />
          </BaseRadioCheckboxControl>
          Custom
        </BaseRadioCheckboxLabel>
      </div>,
    );

    const indicators = root.querySelectorAll("[data-sibling-input]");
    await userEvent.unhover(root);
    expect(computed(indicators.item(0), "border-top-color")).toBe(
      resolve("border-color", lightTheme.borderColors.colorBorderStrong),
    );
    expect(computed(indicators.item(1), "border-top-color")).toBe(
      resolve("border-color", lightTheme.borderColors.colorBorderPrimary),
    );
  },
);

test("breakpoint overrides keep the defaults of all four parts below the breakpoint", async () => {
  await page.viewport(320, 600);

  const root = render(
    <div>
      <input defaultChecked id="updates" type="checkbox" />
      <BaseRadioCheckboxLabel htmlFor="updates" marginBottom={{ md: "space30" }}>
        <BaseRadioCheckboxControl
          _checkedSibling={{ backgroundColor: { md: "colorBackgroundError" } }}
          transition="none"
          width={{ md: "sizeSquare60" }}
        >
          <span>✓</span>
        </BaseRadioCheckboxControl>
        <BaseRadioCheckboxLabelText marginInlineStart={{ md: "space30" }}>
          Updates
        </BaseRadioCheckboxLabelText>
      </BaseRadioCheckboxLabel>
      <BaseRadioCheckboxHelpText helpTextId="details" marginInlineStart={{ md: "space90" }}>
        Weekly
      </BaseRadioCheckboxHelpText>
    </div>,
  );

  const label = root.querySelector("label")!;
  const control = root.querySelector("[data-sibling-input]")!;
  const text = control.nextElementSibling!;
  const help = label.nextElementSibling!;
  await userEvent.unhover(root);
  expect(computed(label, "margin-bottom")).toBe("0px");
  expect(computed(control, "width")).toBe("16px");
  expect(computed(control, "background-color")).toBe(
    resolve("background-color", lightTheme.backgroundColors.colorBackgroundPrimary),
  );
  expect(computed(text, "margin-inline-start")).toBe("4px");
  expect(computed(help, "margin-inline-start")).toBe("24px");
  await page.viewport(1024, 600);
  expect(computed(label, "margin-bottom")).toBe("8px");
  expect(computed(control, "width")).toBe("20px");
  expect(computed(control, "background-color")).toBe(
    resolve("background-color", lightTheme.backgroundColors.colorBackgroundError),
  );
  expect(computed(text, "margin-inline-start")).toBe("8px");
  expect(computed(help, "margin-inline-start")).toBe("32px");
});
