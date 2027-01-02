import { createRef, useState } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { darkTheme, lightTheme } from "../../tokens/index.ts";
import { HiddenRadio, Radio, RadioGroup } from "./index.ts";

test("the translated legend, instructions and errors describe a required choice", async () => {
  const ref = createRef<HTMLInputElement>();
  const group = createRef<HTMLFieldSetElement>();
  const change = vi.fn();
  const focus = vi.fn();
  render(
    <form>
      <span id="extra">France.</span>
      <RadioGroup
        errorText="Choisissez un mode."
        helpText="En euros."
        i18nRequiredLabel="(requis)"
        legend="Paiement"
        name="mode"
        onChange={change}
        ref={group}
        required
      >
        <Radio
          aria-describedby="extra"
          helpText="Sans frais."
          id="card"
          onFocus={focus}
          ref={ref}
          value="card"
        >
          Carte
        </Radio>
        <Radio disabled value="cash">
          Espèces
        </Radio>
        <Radio value="transfer">Virement</Radio>
      </RadioGroup>
      <button type="reset">Effacer</button>
    </form>,
  );
  const field = page.getByRole("group", { exact: true, name: "(requis) Paiement" });
  expect(field.element()).toBe(group.current);
  await expect.element(field).toHaveAccessibleDescription("En euros. Choisissez un mode.");
  expect(field.element().querySelector("[title]")).toHaveAttribute("title", "(requis)");
  const card = page.getByRole("radio", { name: "Carte" });
  expect(card.element()).toBe(ref.current);
  await expect.element(card).toHaveAccessibleDescription("France. Sans frais.");
  expect(ref.current).toHaveAttribute("aria-invalid", "true");
  expect(ref.current?.validity.valueMissing).toBe(true);
  const form = document.forms[0]!;
  const dots = form.querySelectorAll("svg circle");
  expect([...dots].every((dot) => computed(dot, "visibility") === "hidden")).toBe(true);
  expect(new FormData(form).has("mode")).toBe(false);
  await userEvent.tab();
  await expect.element(card).toHaveFocus();
  expect(focus).toHaveBeenCalledOnce();
  expect(computed(form.querySelector("[data-sibling-input]")!, "outline-style")).toBe("solid");
  await userEvent.keyboard("[Space]");
  expect(computed(dots[0]!, "visibility")).toBe("visible");
  await userEvent.keyboard("[ArrowDown]");
  await expect.element(page.getByRole("radio", { name: "Virement" })).toHaveFocus();
  expect(change).toHaveBeenLastCalledWith("transfer");
  expect(new FormData(form).getAll("mode")).toEqual(["transfer"]);
  expect(computed(dots[0]!, "visibility")).toBe("hidden");
  expect(computed(dots[2]!, "visibility")).toBe("visible");
  await userEvent.tab();
  const reset = page.getByRole("button");
  await expect.element(reset).toHaveFocus();
  await reset.click();
  expect(computed(dots[2]!, "visibility")).toBe("hidden");
});

function Payment() {
  const [value, setValue] = useState("");

  return (
    <RadioGroup legend="Method" name="method" onChange={setValue} value={value}>
      <Radio>Standard</Radio>
      <Radio value="">None</Radio>
      <Radio defaultChecked value="card">
        Card
      </Radio>
    </RadioGroup>
  );
}

test("a controlled value overrides option defaults and follows label clicks", async () => {
  render(<Payment />);
  await expect.element(page.getByRole("radio", { name: "None" })).toBeChecked();
  await page.getByText("Card").click();
  await expect.element(page.getByRole("radio", { name: "Card" })).toBeChecked();
});

test("controlled selection round-trips the native default and an explicit empty value", async () => {
  render(
    <form>
      <Payment />
    </form>,
  );
  const form = document.forms[0]!;

  await page.getByText("Standard").click();
  await expect.element(page.getByRole("radio", { name: "Standard" })).toBeChecked();
  expect(new FormData(form).get("method")).toBe("on");

  await page.getByText("None").click();
  await expect.element(page.getByRole("radio", { name: "None" })).toBeChecked();
  expect(new FormData(form).get("method")).toBe("");
});

test("disabled selections stay visible and do not submit", () => {
  const form = render(
    <form>
      <RadioGroup disabled legend="Mode" name="mode" value="sms">
        <Radio value="sms">SMS</Radio>
        <Radio value="email">Email</Radio>
      </RadioGroup>
    </form>,
  );

  expect(form.querySelector("input")).toBeDisabled();
  expect(computed(form.querySelector("circle")!, "visibility")).toBe("visible");
  expect(new FormData(document.forms[0]!).has("mode")).toBe(false);
});

test("style props customize the visible parts and hidden still removes them", () => {
  const form = render(
    <form>
      <RadioGroup legend="Mode" name="mode" orientation="horizontal" padding="space40">
        <Radio
          className="choice"
          padding={{ base: "space30" }}
          style={{ marginLeft: 7 }}
          value="sms"
        >
          SMS
        </Radio>
        <Radio display="flex" hidden value="email">
          Email
        </Radio>
      </RadioGroup>
      <RadioGroup display="flex" hidden legend="Hidden" name="hidden">
        <Radio>Voice</Radio>
      </RadioGroup>
      <HiddenRadio aria-label="Other" display="block" hidden />
    </form>,
  );

  expect(computed(form.querySelector("fieldset")!, "padding")).toBe("12px");
  expect(computed(form.querySelector(".choice")!, "padding")).toBe("8px");
  expect(computed(form.querySelector(".choice")!, "margin-left")).toBe("7px");
  expect(
    computed(
      form.querySelector('[data-paste-element="RADIO_GROUP_FIELD"]')!.parentElement!,
      "flex-direction",
    ),
  ).toBe("row");
  expect(form.querySelectorAll("[hidden]")).toHaveLength(3);

  for (const item of form.querySelectorAll("[hidden]")) {
    expect(computed(item, "display")).toBe("none");
  }
});

test("a custom hidden input keeps its ref, name, keyboard behavior and default on reset", async () => {
  const ref = createRef<HTMLInputElement>();
  const change = vi.fn();

  const form = render(
    <form>
      <HiddenRadio
        defaultChecked
        id="daily"
        name="schedule"
        onChange={change}
        ref={ref}
        value="daily"
      />
      <label htmlFor="daily">Daily</label>
      <HiddenRadio id="weekly" name="schedule" value="weekly" />
      <label htmlFor="weekly">Weekly</label>
      <button type="reset">Reset</button>
    </form>,
  );

  expect(ref.current).toBe(page.getByRole("radio", { name: "Daily" }).element());
  expect(computed(ref.current!, "clip-path")).toBe("inset(50%)");
  await userEvent.tab();
  await userEvent.keyboard("[ArrowRight]");
  expect(new FormData(document.forms[0]!).get("schedule")).toBe("weekly");
  await userEvent.keyboard("[ArrowLeft]");
  expect(change).toHaveBeenCalledOnce();
  await userEvent.click(form.querySelector('label[for="weekly"]')!);
  await page.getByRole("button").click();
  expect(ref.current).toBeChecked();
});

const background = (label: Element) =>
  computed(label.querySelector("[data-sibling-input]")!, "background-color");

for (const [name, theme] of Object.entries({ dark: darkTheme, light: lightTheme })) {
  const color = (token: keyof typeof theme.backgroundColors) =>
    resolve("background-color", theme.backgroundColors[token]);

  test("the selected indicator follows label hover and option errors in " + name, async () => {
    const groupChange = vi.fn();
    const optionChange = vi.fn();

    const root = render(
      <div data-panda-theme={name}>
        <RadioGroup legend="Delivery" name="delivery" onChange={groupChange}>
          <Radio defaultChecked value="email">
            Email
          </Radio>
          <Radio element="PHONE" hasError onChange={optionChange} value="sms">
            SMS
          </Radio>
        </RadioGroup>
      </div>,
    );

    const [email, sms] = root.querySelectorAll("label");
    await userEvent.unhover(root);
    await expect.poll(() => background(email!)).toBe(color("colorBackgroundPrimary"));
    await userEvent.hover(email!);
    await expect.poll(() => background(email!)).toBe(color("colorBackgroundPrimaryStronger"));
    await userEvent.click(sms!);
    expect(optionChange).toHaveBeenCalledOnce();
    expect(groupChange).not.toHaveBeenCalled();
    expect(root.querySelector('[data-paste-element="PHONE_CONTROL_CIRCLE"]')).toBeVisible();
    await expect.poll(() => background(sms!)).toBe(color("colorBackgroundErrorStronger"));
    await userEvent.unhover(sms!);
    await expect.poll(() => background(sms!)).toBe(color("colorBackgroundError"));
  });
}

function ConditionalError() {
  const [error, setError] = useState<string | false>(false);

  return (
    <div data-panda-theme="light">
      <RadioGroup errorText={error} legend="Delivery" name="delivery">
        <Radio defaultChecked value="email">
          Email
        </Radio>
        <Radio hasError={false} value="sms">
          SMS
        </Radio>
        <Radio hasError value="post">
          Post
        </Radio>
      </RadioGroup>
      <button onClick={() => setError("Choose another method.")} type="button">
        Validate
      </button>
      <button onClick={() => setError("")} type="button">
        Clear
      </button>
    </div>
  );
}

test("radios follow the visible group error unless an option overrides it", async () => {
  const root = render(<ConditionalError />);
  const group = page.getByRole("group", { name: "Delivery" });
  const label = root.querySelector("label")!;
  const primary = resolve("background-color", lightTheme.backgroundColors.colorBackgroundPrimary);
  const error = resolve("background-color", lightTheme.backgroundColors.colorBackgroundError);
  const invalid = () => [...root.querySelectorAll("input")].map((input) => input.ariaInvalid);

  await userEvent.unhover(root);
  expect(invalid()).toEqual(["false", "false", "true"]);
  await expect.element(group).not.toHaveAccessibleDescription();
  await expect.poll(() => background(label)).toBe(primary);

  await page.getByRole("button", { name: "Validate" }).click();
  await expect.element(group).toHaveAccessibleDescription("Choose another method.");
  await expect.element(page.getByText("Choose another method.")).toBeVisible();
  expect(invalid()).toEqual(["true", "false", "true"]);
  await expect.poll(() => background(label)).toBe(error);

  await page.getByRole("button", { name: "Clear" }).click();
  await expect.element(group).not.toHaveAccessibleDescription();
  expect(invalid()).toEqual(["false", "false", "true"]);
  await expect.poll(() => background(label)).toBe(primary);
});

test("Radio style props follow the native input through keyboard selection and reset", async () => {
  const form = render(
    <form>
      <RadioGroup legend="Delivery" name="delivery">
        <Radio
          _checked={{ paddingLeft: "space40" }}
          _focus={{ paddingTop: "space30" }}
          _focusVisible={{ paddingRight: "space40" }}
          defaultChecked
          value="email"
        >
          Email
        </Radio>
        <Radio _disabled={{ paddingBottom: "space40" }} disabled value="post">
          Post
        </Radio>
        <Radio
          _checked={{ paddingLeft: "space40" }}
          _invalid={{ paddingBottom: "space30" }}
          hasError
          value="sms"
        >
          SMS
        </Radio>
      </RadioGroup>
      <button type="reset">Reset</button>
    </form>,
  );

  const choices = form.querySelectorAll('[data-paste-element="RADIO"]');
  const email = getComputedStyle(choices.item(0));
  const post = getComputedStyle(choices.item(1));
  const sms = getComputedStyle(choices.item(2));

  expect(email.paddingLeft).toBe("12px");
  expect(post.paddingBottom).toBe("12px");
  expect(sms.paddingBottom).toBe("8px");
  expect(sms.paddingLeft).toBe("0px");

  await userEvent.tab();
  expect(email.paddingTop).toBe("8px");
  expect(email.paddingRight).toBe("12px");
  await userEvent.keyboard("[ArrowDown]");
  await expect.element(page.getByRole("radio", { name: "SMS" })).toHaveFocus();
  expect(email.padding).toBe("0px");
  expect(sms.paddingLeft).toBe("12px");

  await userEvent.tab();
  await expect.element(page.getByRole("button", { name: "Reset" })).toHaveFocus();
  await userEvent.keyboard("[Space]");
  expect(email.paddingLeft).toBe("12px");
  expect(sms.paddingLeft).toBe("0px");
});
