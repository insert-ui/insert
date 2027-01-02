import { createRef, useState } from "react";
import { test, expect, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render } from "../../../browser-setup/render.ts";
import {
  Checkbox,
  CheckboxGroup,
  CheckboxDisclaimer,
  HiddenCheckbox,
  CheckboxIcon,
} from "./index.ts";

test("the native value and mark follow the label, Space and form reset", async () => {
  const ref = createRef<HTMLInputElement>();
  const change = vi.fn();
  const focus = vi.fn();

  const root = render(
    <form>
      <span id="extra">Chaque jour.</span>
      <Checkbox
        aria-describedby="extra"
        defaultChecked
        helpText="Par SMS."
        id="news"
        name="news"
        onChange={change}
        onFocus={focus}
        ref={ref}
        value="yes"
      >
        Actualités
      </Checkbox>
    </form>,
  );

  const field = page.getByRole("checkbox", { name: "Actualités" });
  await expect.element(field).toHaveAccessibleDescription("Chaque jour. Par SMS.");
  const icon = root.querySelector("svg")!;
  expect(ref.current?.id).toBe("news");
  await userEvent.tab();
  expect(focus).toHaveBeenCalledOnce();
  await expect.element(field).toHaveFocus();
  expect(root.querySelector("label")).toHaveAttribute("data-focus-visible");
  expect(computed(root.querySelector("[data-sibling-input]")!, "outline-style")).toBe("solid");
  await userEvent.keyboard("[Space]");
  expect(new FormData(document.forms[0]!).has("news")).toBe(false);
  expect(computed(icon, "visibility")).toBe("hidden");
  document.forms[0]!.reset();
  expect(computed(icon, "visibility")).toBe("visible");
  expect(new FormData(document.forms[0]!).get("news")).toBe("yes");
  await userEvent.click(root.querySelector("label")!);
  expect(ref.current?.checked).toBe(false);
  expect(change).not.toHaveBeenCalled();
});

function Results() {
  const [all, setAll] = useState(false);

  return (
    <CheckboxGroup isSelectAll legend="Results" name="results">
      <Checkbox
        _mixed={{ paddingTop: "space30" }}
        checked={all}
        indeterminate={!all}
        name=""
        onChange={(event) => setAll(event.currentTarget.checked)}
      >
        Select all
      </Checkbox>
      <Checkbox checked value="identity">
        Identity carrier
      </Checkbox>
      <Checkbox
        checked={all}
        onChange={(event) => setAll(event.currentTarget.checked)}
        value="caller_name"
      >
        Caller name
      </Checkbox>
    </CheckboxGroup>
  );
}

test("mixed selection tracks both children without adding a form value", async () => {
  const form = render(
    <form>
      <Results />
    </form>,
  );

  const all = form.querySelector("input")!;
  const values = () => new FormData(all.form!).getAll("results");
  expect(all.indeterminate).toBe(true);
  expect(computed(all.parentElement!, "padding-top")).toBe("8px");
  expect(all).toHaveAttribute("aria-checked", "mixed");
  expect(values()).toEqual(["identity"]);
  await userEvent.click(page.getByText("Select all"));
  expect(all.indeterminate).toBe(false);
  expect(computed(all.parentElement!, "padding-top")).toBe("4px");
  expect(all.checked).toBe(true);
  expect(values()).toEqual(["identity", "caller_name"]);
  await userEvent.click(page.getByText("Caller name"));
  expect(all.indeterminate).toBe(true);
  expect(computed(all.parentElement!, "padding-top")).toBe("8px");
  expect(values()).toEqual(["identity"]);
});

test("group defaults, overrides and controlled callbacks reach the intended fields", async () => {
  const group = createRef<HTMLFieldSetElement>();
  const change = vi.fn();
  const local = vi.fn();
  render(
    <form>
      <CheckboxGroup
        errorText="Changez de jour."
        i18nRequiredLabel="(requis)"
        legend="Jours"
        name="day"
        onChange={change}
        orientation="horizontal"
        ref={group}
        required
      >
        <Checkbox checked={false} value="mon">
          Lundi
        </Checkbox>
        <Checkbox checked hasError={false} name="other" onChange={local} value="tue">
          Mardi
        </Checkbox>
        <Checkbox defaultChecked disabled value="wed">
          Mercredi
        </Checkbox>
      </CheckboxGroup>
    </form>,
  );
  expect(group.current).toHaveAccessibleName("(requis) Jours");
  expect(group.current).toHaveAccessibleDescription("Changez de jour.");
  const inputs = group.current!.querySelectorAll("input");
  expect(inputs[0]).toHaveAttribute("aria-invalid", "true");
  expect(inputs[1]).toHaveAttribute("aria-invalid", "false");
  expect(inputs[2]).toBeDisabled();
  await userEvent.click(page.getByText("Lundi"));
  expect(change).toHaveBeenCalledWith(true);
  await userEvent.click(page.getByText("Mardi"));
  expect(local).toHaveBeenCalledOnce();
  expect(change).toHaveBeenCalledOnce();
  expect([...new FormData(document.forms[0]!)]).toEqual([["other", "tue"]]);
});

test("a disclaimer links translated instructions, error and required marker", async () => {
  const input = createRef<HTMLInputElement>();

  const root = render(
    <CheckboxDisclaimer
      element="TERMS"
      errorText="Acceptez les conditions."
      helpText="Lisez les conditions."
      i18nRequiredLabel="(requis)"
      padding="space20"
      ref={input}
      required
    >
      Confirmer
    </CheckboxDisclaimer>,
  );

  expect(input.current).toHaveAccessibleName("(requis) Confirmer");
  expect(input.current).toHaveAccessibleDescription(
    "Acceptez les conditions. Lisez les conditions.",
  );
  expect(input.current).toBeRequired();
  expect(input.current).toHaveAttribute("aria-invalid", "true");
  expect(computed(root.querySelector('[data-paste-element="TERMS"]')!, "padding-top")).toBe("4px");
});

test("hidden overrides display and disabled groups omit checked values", async () => {
  const root = render(
    <form>
      <Checkbox display="flex" hidden>
        Hidden
      </Checkbox>
      <CheckboxGroup display="flex" hidden legend="Hidden" name="group">
        <Checkbox>Item</Checkbox>
      </CheckboxGroup>
      <CheckboxDisclaimer display="flex" errorText="Hidden" hidden>
        Agreement
      </CheckboxDisclaimer>
      <HiddenCheckbox aria-label="Hidden" display="block" hidden />
      <CheckboxIcon checked display="block" hidden />
      <CheckboxGroup disabled legend="Unavailable" name="disabled">
        <Checkbox defaultChecked>Voice</Checkbox>
      </CheckboxGroup>
    </form>,
  );

  for (const node of root.querySelectorAll("[hidden]")) {
    expect(computed(node, "display")).toBe("none");
  }

  expect([...new FormData(document.forms[0]!)]).toEqual([]);
  await expect.element(page.getByRole("checkbox", { name: "Voice" })).toBeDisabled();
});

test("styles stay on the visible option and the input keeps its attributes", async () => {
  const root = render(
    <Checkbox
      _hover={{ paddingBottom: "space40" }}
      className="custom"
      data-testid="option"
      element="OPT"
      paddingInline="space30"
      style={{ paddingTop: 7 }}
    >
      Email
    </Checkbox>,
  );

  expect(root).toHaveClass("custom");
  expect(root.querySelector("input")).toHaveAttribute("data-testid", "option");
  expect(computed(root, "padding-top")).toBe("7px");
  expect(computed(root, "padding-inline-start")).toBe("8px");
  await userEvent.hover(root.querySelector("label")!);
  expect(computed(root, "padding-bottom")).toBe("12px");
  expect(root.querySelector("label")).toHaveAttribute("data-hovered");
});

test("hover and focus keep the native ref attached and the mixed mark visible", async () => {
  const ref = vi.fn();

  const root = render(
    <Checkbox hasError indeterminate ref={ref}>
      All
    </Checkbox>,
  );

  const input = root.querySelector("input")!;
  const icon = root.querySelector("svg")!;
  expect(input.indeterminate).toBe(true);
  expect(computed(icon, "visibility")).toBe("visible");
  await userEvent.tab();
  await userEvent.hover(root.querySelector("label")!);
  expect(ref).toHaveBeenCalledOnce();
  expect(ref).toHaveBeenCalledWith(input);
  await userEvent.keyboard("[Space]");
  expect(input.indeterminate).toBe(true);
  expect(input.checked).toBe(true);
});

function Availability() {
  const [disabled, setDisabled] = useState(true);

  return (
    <form>
      <CheckboxGroup disabled={disabled} legend="Channels" name="channel">
        <Checkbox defaultChecked disabled={false} value="sms">
          SMS
        </Checkbox>
        <Checkbox defaultChecked disabled value="fax">
          Fax
        </Checkbox>
        <Checkbox value="email">Email</Checkbox>
      </CheckboxGroup>
      <button onClick={() => setDisabled(false)} type="button">
        Enable
      </button>
    </form>
  );
}

test("the fieldset disables every choice until the group is enabled again", async () => {
  render(<Availability />);
  const sms = page.getByRole("checkbox", { name: "SMS" });
  const email = page.getByRole("checkbox", { name: "Email" });
  const enable = page.getByRole("button", { name: "Enable" });
  await expect.element(sms).toBeDisabled();
  await expect.element(email).toBeDisabled();
  page.getByText("SMS").element().closest("label")!.click();
  await expect.element(sms).toBeChecked();
  await userEvent.tab();
  await expect.element(enable).toHaveFocus();
  expect([...new FormData(document.forms[0]!)]).toEqual([]);
  await userEvent.keyboard("[Enter]");
  await expect.element(sms).toBeEnabled();
  await expect.element(page.getByRole("checkbox", { name: "Fax" })).toBeDisabled();
  expect([...new FormData(document.forms[0]!)]).toEqual([["channel", "sms"]]);
  await userEvent.tab({ shift: true });
  await expect.element(email).toHaveFocus();
  await userEvent.keyboard("[Space]");
  await userEvent.tab({ shift: true });
  await expect.element(sms).toHaveFocus();
  await userEvent.click(page.getByText("SMS"));
  expect([...new FormData(document.forms[0]!)]).toEqual([["channel", "email"]]);
});

test("visible option styles follow the native field through focus, selection and reset", async () => {
  const form = render(
    <form>
      <Checkbox
        _checked={{ paddingTop: "space20" }}
        _focus={{ paddingRight: "space30" }}
        _focusVisible={{ paddingBottom: "space40" }}
        _invalid={{ paddingLeft: "space50" }}
        hasError
      >
        Updates
      </Checkbox>
      <Checkbox _disabled={{ paddingTop: "space60" }} disabled>
        Unavailable
      </Checkbox>
    </form>,
  );

  const [option, disabled] = form.children;
  expect(computed(disabled!, "padding-top")).toBe("20px");
  expect(computed(option!, "padding-left")).toBe("16px");
  expect(computed(option!, "padding-top")).toBe("0px");
  await userEvent.tab();
  expect(computed(option!, "padding-right")).toBe("8px");
  expect(computed(option!, "padding-bottom")).toBe("12px");
  await userEvent.keyboard("[Space]");
  expect(computed(option!, "padding-top")).toBe("4px");
  document.forms[0]!.reset();
  expect(computed(option!, "padding-top")).toBe("0px");
});

test("the disclaimer panel follows its own checkbox through keyboard selection and reset", async () => {
  const form = render(
    <form>
      <CheckboxDisclaimer
        _checked={{ paddingTop: "space20" }}
        _focus={{ paddingRight: "space30" }}
        _focusVisible={{ paddingBottom: "space40" }}
        _invalid={{ paddingLeft: "space60" }}
        element="TERMS"
        errorText="Accept the terms."
        helpText={<input aria-label="Other" defaultChecked type="checkbox" />}
      >
        Accept
      </CheckboxDisclaimer>
    </form>,
  );

  const panel = form.querySelector('[data-paste-element="TERMS"]')!;
  expect(computed(panel, "padding-top")).toBe("16px");
  expect(computed(panel, "padding-left")).toBe("20px");
  await userEvent.tab();
  await expect.element(page.getByRole("checkbox", { name: "Accept" })).toHaveFocus();
  expect(computed(panel, "padding-right")).toBe("8px");
  expect(computed(panel, "padding-bottom")).toBe("12px");
  await userEvent.keyboard("[Space]");
  expect(computed(panel, "padding-top")).toBe("4px");
  document.forms[0]!.reset();
  expect(computed(panel, "padding-top")).toBe("16px");
  await userEvent.tab();
  await expect.element(page.getByRole("checkbox", { name: "Other" })).toHaveFocus();
  expect(computed(panel, "padding-right")).toBe("16px");
  expect(computed(panel, "padding-bottom")).toBe("16px");
});

test("the disclaimer panel reflects group disable and group errors", () => {
  const group = render(
    <CheckboxGroup disabled errorText="Confirm the agreement." legend="Terms" name="terms">
      <CheckboxDisclaimer
        _disabled={{ paddingTop: "space20" }}
        _invalid={{ paddingLeft: "space60" }}
      >
        Agree
      </CheckboxDisclaimer>
    </CheckboxGroup>,
  );

  const panels = group.querySelectorAll('[data-paste-element="CHECKBOX_DISCLAIMER"]');
  expect(computed(panels[0]!, "padding-top")).toBe("4px");
  expect(computed(panels[0]!, "padding-left")).toBe("20px");
});

test.each(["horizontal", "vertical"] as const)(
  "select all uses the first field across %s fragments",
  (orientation) => {
    const root = render(
      <CheckboxGroup isSelectAll legend="Locations" name="locations" orientation={orientation}>
        {false}
        <>
          {null}
          <Checkbox>Everywhere</Checkbox>
          <>
            <Checkbox>East</Checkbox>
          </>
        </>
        <Checkbox>West</Checkbox>
      </CheckboxGroup>,
    );

    const [summary, ...choices] = root.querySelectorAll("[data-insert-input-state]");
    expect(computed(summary!, "padding-block-start")).toBe("4px");
    expect(computed(summary!, "background-color")).not.toBe("rgba(0, 0, 0, 0)");
    expect(choices).toHaveLength(2);

    for (const choice of choices) {
      expect(computed(choice, "padding-inline-start")).toBe(
        orientation === "vertical" ? "8px" : "0px",
      );
      expect(computed(choice, "padding-block-start")).toBe("0px");
    }
  },
);

test("hover styles skip disabled choices and apply to enabled choices", async () => {
  const form = render(
    <form>
      <Checkbox _hover={{ paddingBottom: "space40" }} disabled>
        Standalone
      </Checkbox>
      <CheckboxGroup disabled legend="Delivery" name="delivery">
        <Checkbox _hover={{ paddingBottom: "space40" }}>Express</Checkbox>
      </CheckboxGroup>
      <Checkbox _hover={{ paddingBottom: "space40" }}>Available</Checkbox>
    </form>,
  );

  const options = form.querySelectorAll("[data-insert-input-state]");
  expect(options).toHaveLength(3);

  for (const [index, option] of options.entries()) {
    const label = option.querySelector("label")!;
    await userEvent.hover(label);
    expect(computed(option, "padding-bottom")).toBe(index === 2 ? "12px" : "0px");
    await userEvent.unhover(label);
  }
});
