import { createRef, useState } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { lightTheme } from "../../tokens/index.ts";
import { RadioButton, RadioButtonGroup } from "./index.ts";

test("a translated fieldset describes the choices and submits the keyboard selection", async () => {
  const group = createRef<HTMLFieldSetElement>();
  const input = createRef<HTMLInputElement>();
  const change = vi.fn();
  const focus = vi.fn();
  render(
    <form>
      <RadioButtonGroup
        attached
        errorText="Falta el día."
        helpText="Elige un día."
        i18nRequiredLabel="Obligatorio"
        legend="Día"
        name="day"
        onChange={change}
        ref={group}
        required
      >
        <RadioButton id="mon" onFocus={focus} ref={input} value="m">
          Lunes
        </RadioButton>
        <RadioButton disabled value="t">
          Martes
        </RadioButton>
        <RadioButton value="w">Miércoles</RadioButton>
      </RadioButtonGroup>
      <button type="submit">Guardar</button>
    </form>,
  );
  const fieldset = page.getByRole("group", { exact: true, name: "Obligatorio Día" });
  expect(fieldset.element()).toBe(group.current);
  await expect.element(fieldset).toHaveAccessibleDescription("Elige un día. Falta el día.");
  expect(group.current?.querySelector("[title]")?.getAttribute("title")).toBe("Obligatorio");
  const monday = page.getByRole("radio", { name: "Lunes" });
  expect(monday.element()).toBe(input.current);
  expect(input.current?.id).toBe("mon");
  expect(input.current?.required).toBe(true);
  expect(input.current?.getAttribute("aria-invalid")).toBe("true");
  expect(input.current?.form?.checkValidity()).toBe(false);
  await userEvent.tab();
  await expect.element(monday).toHaveFocus();
  expect(focus).toHaveBeenCalledOnce();
  const label = input.current!.parentElement!;
  expect(computed(label, "outline-style")).toBe("solid");
  expect(computed(label, "color")).toBe(resolve("color", lightTheme.textColors.colorTextError));
  await userEvent.keyboard("[Space]{ArrowRight}");
  expect(change.mock.calls).toEqual([["m"], ["w"]]);
  await expect.element(page.getByRole("radio", { name: "Miércoles" })).toBeChecked();
  expect([...new FormData(input.current!.form!)]).toEqual([["day", "w"]]);
  await userEvent.tab();
  await expect.element(page.getByRole("button")).toHaveFocus();
});

test("group selection wins and an option handler receives its own input event", async () => {
  const groupChange = vi.fn();
  const optionChange = vi.fn();

  const group = render(
    <RadioButtonGroup legend="Chart" name="chart" onChange={groupChange} value="bar">
      <RadioButton value="bar">Bar</RadioButton>
      <RadioButton
        checked
        onChange={(event) => optionChange(event.currentTarget.value)}
        value="line"
      >
        Line
      </RadioButton>
      <RadioButton defaultChecked value="pie">
        Pie
      </RadioButton>
    </RadioButtonGroup>,
  );

  await userEvent.click(page.getByText("Line"));
  expect(optionChange).toHaveBeenCalledWith("line");
  expect(groupChange).not.toHaveBeenCalled();
  await userEvent.click(page.getByText("Pie"));
  expect(groupChange).toHaveBeenCalledWith("pie");
  expect(group.querySelector(":checked")).toBe(page.getByRole("radio", { name: "Bar" }).element());
});

test("disabled choices keep the selected border but do not submit or take focus", async () => {
  render(
    <form>
      <RadioButtonGroup disabled errorText="Unavailable" legend="Day" name="day">
        <RadioButton defaultChecked value="m">
          Monday
        </RadioButton>
        <RadioButton value="t">Tuesday</RadioButton>
      </RadioButtonGroup>
      <RadioButtonGroup display="flex" hidden legend="Hidden" name="hidden">
        <RadioButton>Hidden group</RadioButton>
      </RadioButtonGroup>
      <RadioButton display="flex" hidden name="other">
        Hidden option
      </RadioButton>
      <RadioButton name="answer" value="yes">
        Yes
      </RadioButton>
    </form>,
  );
  const form = document.querySelector("form")!;
  expect(new FormData(form).has("day")).toBe(false);
  expect(computed(form.querySelector("fieldset[hidden]")!, "display")).toBe("none");
  expect(computed(form.querySelector("label[hidden]")!, "display")).toBe("none");
  const label = form.querySelector("label")!;
  expect(getComputedStyle(label, "::after").borderWidth).toBe("2px");
  expect(computed(label, "cursor")).toBe("not-allowed");
  await userEvent.tab();
  await expect.element(page.getByRole("radio", { name: "Yes" })).toHaveFocus();
});

test("attached labels keep outside corners and consumer styles in RTL", async () => {
  const group = render(
    <RadioButtonGroup
      attached
      dir="rtl"
      element="PRODUCT"
      legend="Product"
      name="product"
      padding="space40"
    >
      <RadioButton hidden>Hidden</RadioButton>
      <RadioButton
        _hover={{ color: "colorTextError" }}
        className="choice"
        element="PHONE"
        paddingX="space60"
        value="phone"
      >
        Phone
      </RadioButton>
      <RadioButton hasError value="text">
        Text
      </RadioButton>
      <RadioButton style={{ paddingLeft: 33 }} value="email">
        Email
      </RadioButton>
    </RadioButtonGroup>,
  );

  const [phone, text, email] = group.querySelectorAll("label:not([hidden])");
  expect(group.getAttribute("data-paste-element")).toBe("PRODUCT");
  expect(computed(group, "padding")).not.toBe("0px");
  expect(phone!.matches(".choice[data-paste-element=PHONE]")).toBe(true);
  expect(computed(phone!.parentElement!, "column-gap")).toBe("1px");
  expect(computed(phone!, "border-top-right-radius")).not.toBe("0px");
  expect(computed(phone!, "border-top-left-radius")).toBe("0px");
  expect(computed(text!, "border-radius")).toBe("0px");
  expect(computed(text!, "color")).toBe(resolve("color", lightTheme.textColors.colorTextError));
  expect(computed(email!, "padding-left")).toBe("33px");
  expect(computed(phone!, "padding-left")).not.toBe(computed(text!, "padding-left"));
  await userEvent.hover(phone!);
  expect(computed(phone!, "color")).toBe(resolve("color", lightTheme.textColors.colorTextError));
});

test("separate choices follow native form reset and option names", async () => {
  render(
    <form>
      <RadioButtonGroup legend="Contact" name="contact">
        <RadioButton defaultChecked value="phone">
          Phone
        </RadioButton>
        <RadioButton value="email">Email</RadioButton>
        <RadioButton defaultChecked name="backup" value="text">
          Text
        </RadioButton>
      </RadioButtonGroup>
    </form>,
  );

  const form = document.querySelector("form")!;
  const [phone, email] = form.querySelectorAll("label");

  expect(computed(phone!.parentElement!, "flex-wrap")).toBe("wrap");
  expect(computed(phone!.parentElement!, "column-gap")).not.toBe("1px");
  await userEvent.click(email!);
  expect([...new FormData(form)]).toEqual([
    ["contact", "email"],
    ["backup", "text"],
  ]);
  expect(getComputedStyle(email!, "::after").borderWidth).toBe("2px");
  form.reset();
  expect([...new FormData(form)]).toEqual([
    ["contact", "phone"],
    ["backup", "text"],
  ]);
  expect(getComputedStyle(phone!, "::after").borderWidth).toBe("2px");
  expect(getComputedStyle(email!, "::after").content).toBe("none");
});

function Contact() {
  const [error, setError] = useState<string | false>(false);

  return (
    <>
      <RadioButtonGroup errorText={error} helpText="Choose one." legend="Contact" name="contact">
        <RadioButton value="phone">Phone</RadioButton>
        <RadioButton hasError value="text">
          Text
        </RadioButton>
        <RadioButton hasError={false} value="email">
          Email
        </RadioButton>
      </RadioButtonGroup>
      <button onClick={() => setError("Contact required.")} type="button">
        Validate
      </button>
      <button onClick={() => setError("")} type="button">
        Clear
      </button>
    </>
  );
}

test("only a visible group error changes inherited validation and the description", async () => {
  const group = render(<Contact />);
  const fieldset = page.getByRole("group", { name: "Contact" });
  const radios = [...group.querySelectorAll("input")];
  const normal = resolve("color", lightTheme.textColors.colorText);
  const invalid = resolve("color", lightTheme.textColors.colorTextError);

  function checkOptions(hasError: boolean) {
    expect(radios.map((radio) => radio.getAttribute("aria-invalid"))).toEqual([
      String(hasError),
      "true",
      "false",
    ]);
    expect(radios.map((radio) => computed(radio.parentElement!, "color"))).toEqual([
      hasError ? invalid : normal,
      invalid,
      normal,
    ]);
  }

  await expect.element(fieldset).toHaveAccessibleDescription("Choose one.");
  checkOptions(false);
  await userEvent.click(page.getByRole("button", { name: "Validate" }));
  await expect.element(fieldset).toHaveAccessibleDescription("Choose one. Contact required.");
  checkOptions(true);
  await userEvent.click(page.getByRole("button", { name: "Clear" }));
  await expect.element(fieldset).toHaveAccessibleDescription("Choose one.");
  checkOptions(false);
});

test("consumer state styles follow the native input through selection, focus and reset", async () => {
  render(
    <form>
      <RadioButtonGroup legend="Contact" name="contact">
        <RadioButton
          _checked={{ backgroundColor: "colorBackgroundStrong" }}
          _focus={{ fontStyle: "italic" }}
          _focusVisible={{ textDecoration: "underline" }}
          defaultChecked
          value="phone"
        >
          Phone
        </RadioButton>
        <RadioButton _invalid={{ color: "colorText" }} hasError value="text">
          Text
        </RadioButton>
        <RadioButton _disabled={{ opacity: "0.5" }} disabled value="email">
          Email
        </RadioButton>
      </RadioButtonGroup>
      <RadioButtonGroup disabled legend="Backup" name="backup">
        <RadioButton _disabled={{ opacity: "0.5" }} value="mail">
          Mail
        </RadioButton>
      </RadioButtonGroup>
    </form>,
  );

  const form = document.querySelector("form")!;
  const [phone, text, email, mail] = form.querySelectorAll("label");
  const selected = resolve("background-color", lightTheme.backgroundColors.colorBackgroundStrong);

  expect(computed(phone!, "background-color")).toBe(selected);
  expect(computed(text!, "color")).toBe(resolve("color", lightTheme.textColors.colorText));
  expect(computed(email!, "opacity")).toBe("0.5");
  expect(computed(mail!, "opacity")).toBe("0.5");
  await userEvent.tab();
  expect(computed(phone!, "font-style")).toBe("italic");
  expect(computed(phone!, "text-decoration-line")).toBe("underline");
  await userEvent.keyboard("{ArrowRight}");
  expect(computed(phone!, "font-style")).toBe("normal");
  expect(computed(phone!, "background-color")).not.toBe(selected);
  form.reset();
  expect(computed(phone!, "background-color")).toBe(selected);
});

function ControlledContact() {
  const [value, setValue] = useState("");

  return (
    <RadioButtonGroup legend="Contact" name="contact" onChange={setValue} value={value}>
      <RadioButton>Phone</RadioButton>
      <RadioButton value="">Text</RadioButton>
    </RadioButtonGroup>
  );
}

test("a controlled radio round-trips the native default value and an explicit empty string", async () => {
  const group = render(<ControlledContact />);
  const [phone, text] = group.querySelectorAll("input");

  expect(text!.checked).toBe(true);
  await userEvent.click(page.getByText("Phone"));
  expect(phone!.value).toBe("on");
  expect(phone!.checked).toBe(true);
  await userEvent.click(page.getByText("Text"));
  expect(text!.value).toBe("");
  expect(text!.checked).toBe(true);
});

test.each(["ltr", "rtl"])("attached corners follow visible options in %s", async (dir) => {
  const group = render(
    <RadioButtonGroup attached dir={dir} legend="Day" name="day">
      <RadioButton hidden>Hidden</RadioButton>
      <RadioButton display="none">Sunday</RadioButton>
      <RadioButton display={{ base: "none", md: "inline-flex" }}>Monday</RadioButton>
      <RadioButton>Tuesday</RadioButton>
      <RadioButton borderRadius="borderRadiusPill">Wednesday</RadioButton>
      <RadioButton>Thursday</RadioButton>
      <RadioButton display={["none", "inline-flex", "none", "inline-flex"]}>Friday</RadioButton>
      <RadioButton style={{ display: "none" }}>Saturday</RadioButton>
    </RadioButtonGroup>,
  );

  const [, , monday, tuesday, wednesday, thursday, friday] = group.querySelectorAll("label");

  for (const width of [390, 600, 1100, 1300]) {
    await page.viewport(width, 600);
    expect(computed(tuesday!, "border-start-start-radius")).toBe(
      computed(monday!, "display") === "none" ? "8px" : "0px",
    );
    expect(computed(thursday!, "border-start-end-radius")).toBe(
      computed(friday!, "display") === "none" ? "8px" : "0px",
    );
    expect(computed(wednesday!, "border-radius")).not.toBe("0px");
  }
});
