import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { lightTheme } from "../../tokens/index.ts";
import { ScreenReaderOnly } from "../screen-reader-only/index.ts";
import { Label, RequiredDot } from "./index.ts";

const { backgroundColors, textColors } = lightTheme;

test("clicking the required marker focuses the field without repeating its required state", async () => {
  const label = createRef<HTMLLabelElement>();
  const click = vi.fn();
  render(
    <>
      <Label className="contact" htmlFor="email" onClick={click} ref={label} required>
        Email address
      </Label>
      <input aria-describedby="help" id="email" required type="email" />
      <ScreenReaderOnly id="help">Use your work address.</ScreenReaderOnly>
    </>,
  );
  const field = page.getByRole("textbox", { exact: true, name: "Email address" });
  await expect.element(field).toHaveAccessibleDescription("Use your work address.");
  await expect.element(field).toBeRequired();
  expect(computed(document.getElementById("help")!, "clip-path")).toBe("inset(50%)");
  expect(label.current?.classList.contains("contact")).toBe(true);
  const dot = label.current!.querySelector('[aria-hidden="true"]')!;
  const circle = getComputedStyle(dot, "::before");
  expect(circle.width).toBe("4px");
  expect(circle.height).toBe("4px");
  expect(circle.backgroundColor).toBe(
    resolve("background-color", backgroundColors.colorBackgroundRequired),
  );
  await userEvent.click(dot);
  expect(click).toHaveBeenCalledOnce();
  await expect.element(field).toHaveFocus();
});

test("translated markers name the group and optional text names the field", async () => {
  const legend = createRef<HTMLLegendElement>();
  render(
    <fieldset>
      <Label as="legend" i18nRequiredLabel="(requis)" ref={legend} required>
        Identité
      </Label>
      <Label htmlFor="middle" i18nOptionalLabel="(facultatif)" optional>
        Prénom
      </Label>
      <input id="middle" />
    </fieldset>,
  );
  await expect.element(page.getByRole("group", { name: "(requis) Identité" })).toBeVisible();
  expect(legend.current?.tagName).toBe("LEGEND");
  expect(computed(legend.current!, "cursor")).toBe("default");
  await userEvent.tab();
  await expect.element(page.getByRole("textbox", { name: "Prénom (facultatif)" })).toHaveFocus();
});

for (const variant of ["default", "inverse"] as const) {
  const inverse = variant === "inverse";
  const weak = inverse ? textColors.colorTextInverseWeaker : textColors.colorTextWeak;
  test(variant + " labels distinguish optional and disabled fields", async () => {
    const label = render(
      <>
        <Label htmlFor="name" i18nOptionalLabel="(optional)" optional variant={variant}>
          Name
        </Label>
        <input id="name" />
        <Label disabled htmlFor="city" variant={variant}>
          City
        </Label>
        <input disabled id="city" />
      </>,
    );

    expect(computed(label, "margin-bottom")).toBe("4px");
    expect(computed(label, "cursor")).toBe("pointer");
    expect(computed(label, "color")).toBe(
      resolve("color", inverse ? textColors.colorTextInverse : textColors.colorText),
    );
    const optional = page.getByText("(optional)").element();
    expect(computed(optional, "font-style")).toBe("italic");
    expect(computed(optional, "color")).toBe(resolve("color", weak));
    const disabled = document.querySelector('label[for="city"]')!;
    expect(computed(disabled, "cursor")).toBe("not-allowed");
    expect(computed(disabled, "color")).toBe(resolve("color", weak));
    await userEvent.click(disabled, { force: true });
    await expect.element(page.getByRole("textbox", { name: "City" })).not.toHaveFocus();
  });
}

test("label and standalone marker accept overrides and preserve hidden", async () => {
  const dot = createRef<HTMLSpanElement>();

  const label = render(
    <>
      <Label
        aria-label="Details"
        as="div"
        color="colorTextError"
        disabled
        marginBottom={["space0", "space40"]}
        role="group"
        variant="inverse"
      >
        <RequiredDot
          _before={{ backgroundColor: "colorBackgroundDestructiveStrong" }}
          cursor="help"
          i18nLabel="Required"
          ref={dot}
          style={{ cursor: "crosshair" }}
        />
      </Label>
      <Label hidden htmlFor="hidden">
        Hidden
      </Label>
      <RequiredDot decorative hidden />
    </>,
  );

  expect(label.tagName).toBe("DIV");
  expect(label.getAttribute("aria-label")).toBe("Details");
  expect(computed(label, "color")).toBe(resolve("color", textColors.colorTextError));
  await page.viewport(399, 600);
  expect(computed(label, "margin-bottom")).toBe("0px");
  await page.viewport(400, 600);
  expect(computed(label, "margin-bottom")).toBe("12px");
  expect(dot.current?.title).toBe("Required");
  expect(dot.current?.textContent).toBe("Required");
  expect(computed(dot.current!, "cursor")).toBe("crosshair");
  expect(getComputedStyle(dot.current!, "::before").backgroundColor).toBe(
    resolve("background-color", backgroundColors.colorBackgroundDestructiveStrong),
  );
  expect(computed(label.nextElementSibling!, "display")).toBe("none");
  expect(computed(label.nextElementSibling!.nextElementSibling!, "display")).toBe("none");
});

test("a native title cannot replace translated text or label a decorative dot", () => {
  const attributes = { title: "Required" };

  const marker = render(
    <>
      <RequiredDot {...attributes} i18nLabel="Requis" />
      <RequiredDot {...attributes} decorative />
    </>,
  );

  expect(marker.getAttribute("title")).toBe("Requis");
  expect(marker.textContent).toBe("Requis");
  const decorative = marker.nextElementSibling!;
  expect(decorative.hasAttribute("title")).toBe(false);
  expect(decorative.getAttribute("aria-hidden")).toBe("true");
  expect(decorative.textContent).toBe("");
});
