import { createRef, useState } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { lightTheme } from "../../tokens/index.ts";
import { Switch, SwitchGroup } from "./index.ts";

test("Space toggles a native switch, reports its value and resets the knob", async () => {
  const ref = createRef<HTMLInputElement>();
  const change = vi.fn();

  const form = render(
    <form>
      <Switch id="sms" name="alerts" onChange={change} ref={ref} value="sms">
        SMS
      </Switch>
    </form>,
  );

  const field = page.getByRole("switch", { name: "SMS" });
  const track = form.querySelector('[data-paste-element="SWITCH_CONTROL"]')!;
  const knob = track.firstElementChild!;
  expect(field.element()).toBe(ref.current);
  expect(ref.current?.id).toBe("sms");
  expect(computed(track, "width")).toBe("30px");
  expect(computed(knob, "width")).toBe("12px");
  await userEvent.tab();
  await expect.element(field).toHaveFocus();
  expect(computed(track, "outline-style")).toBe("solid");
  await userEvent.keyboard(" ");
  await expect.element(field).toBeChecked();
  expect(knob.hasAttribute("data-selected")).toBe(true);
  expect(new FormData(document.forms[0]!).get("alerts")).toBe("sms");
  expect(change).not.toHaveBeenCalled();
  document.forms[0]!.reset();
  await expect.element(field).not.toBeChecked();
  await expect.poll(() => knob.hasAttribute("data-selected")).toBe(false);
});

test("a translated marker and linked help describe the required input", async () => {
  const focus = vi.fn();
  render(
    <>
      <span id="note">Compte.</span>
      <Switch
        aria-describedby="note"
        hasError
        helpText="Activez les alertes."
        i18nRequiredLabel="Obligatoire"
        onFocus={focus}
        required
      >
        Alertes
      </Switch>
    </>,
  );
  const field = page.getByRole("switch", { exact: true, name: "Obligatoire Alertes" });
  await expect.element(field).toHaveAccessibleDescription("Compte. Activez les alertes.");
  await expect.element(field).toHaveAttribute("aria-invalid", "true");
  await expect.element(field).toBeRequired();
  await page.getByText("Alertes", { exact: true }).click();
  await expect.element(field).toBeChecked();
  expect(focus).toHaveBeenCalledOnce();
});

test("the fieldset shares defaults and lets individual switches override them", async () => {
  const group = createRef<HTMLFieldSetElement>();
  const change = vi.fn();
  render(
    <form>
      <SwitchGroup
        disabled
        errorText="Choisissez un jour."
        i18nRequiredLabel="Requis"
        legend="Jours"
        name="jours"
        onChange={change}
        ref={group}
        required
      >
        <Switch defaultChecked value="lundi">
          Lundi
        </Switch>
        <Switch checked={false} disabled={false} value="mardi">
          Mardi
        </Switch>
        <Switch defaultChecked disabled={false} hasError={false} name="autre" value="mercredi">
          Mercredi
        </Switch>
      </SwitchGroup>
    </form>,
  );
  const fieldset = page.getByRole("group", { name: "Requis Jours" });
  expect(fieldset.element()).toBe(group.current);
  await expect.element(fieldset).toHaveAccessibleDescription("Choisissez un jour.");
  await expect.element(page.getByRole("switch", { name: "Lundi" })).toBeDisabled();
  await userEvent.tab();
  const field = page.getByRole("switch", { name: "Mardi" });
  await expect.element(field).toHaveFocus();
  await expect.element(field).toHaveAttribute("aria-invalid", "true");
  await userEvent.keyboard(" ");
  expect(change).toHaveBeenCalledExactlyOnceWith(true);
  await expect.element(field).not.toBeChecked();
  await expect
    .element(page.getByRole("switch", { name: "Mercredi" }))
    .toHaveAttribute("aria-invalid", "false");
  expect([...new FormData(document.forms[0]!)]).toEqual([["autre", "mercredi"]]);
});

test("controlled switches receive input events before the group fallback", async () => {
  const change = vi.fn();

  function Settings() {
    const [checked, setChecked] = useState(true);

    return (
      <SwitchGroup legend="Channels" name="channels" onChange={change}>
        <Switch checked={checked} onChange={(event) => setChecked(event.currentTarget.checked)}>
          Email
        </Switch>
        <Switch defaultChecked readOnly>
          SMS
        </Switch>
      </SwitchGroup>
    );
  }

  render(<Settings />);
  await page.getByText("Email").click();
  await expect.element(page.getByRole("switch", { name: "Email" })).not.toBeChecked();
  await page.getByText("SMS").click();
  await expect.element(page.getByRole("switch", { name: "SMS" })).toBeChecked();
  expect(change).not.toHaveBeenCalled();
});

test("native hidden wins over display and consumers can style the root, track and knob", async () => {
  const root = render(
    <>
      <Switch
        className="custom"
        controlProps={{ borderRadius: "borderRadius0" }}
        element="NEWS"
        knobProps={{ style: { opacity: 0.8 } }}
        padding="space20"
      >
        News
      </Switch>
      <Switch display="flex" hidden>
        Hidden
      </Switch>
    </>,
  );

  expect(root.classList.contains("custom")).toBe(true);
  expect(computed(root, "padding")).toBe("4px");
  const track = root.querySelector('[data-paste-element="NEWS_CONTROL"]')!;
  expect(computed(track, "border-radius")).toBe("0px");
  expect(computed(track.firstElementChild!, "opacity")).toBe("0.8");
  await expect.element(page.getByText("Hidden")).not.toBeVisible();
  await page.getByText("News").hover();
  await expect
    .poll(() => computed(track, "background-color"))
    .toBe(resolve("color", lightTheme.backgroundColors.colorBackgroundStrongest));
});

test("track and knob follow selection, validation and disabled state", async () => {
  const root = render(
    <SwitchGroup
      errorText="Choose a channel."
      legend="Channels"
      name="alerts"
      orientation="horizontal"
    >
      <Switch defaultChecked hasError={false}>
        Email
      </Switch>
      <Switch>SMS</Switch>
      <Switch defaultChecked disabled>
        Voice
      </Switch>
    </SwitchGroup>,
  );

  const tracks = root.querySelectorAll('[data-paste-element="SWITCH_CONTROL"]');
  const colors = lightTheme.backgroundColors;

  expect(computed(tracks[0]!, "background-color")).toBe(
    resolve("color", colors.colorBackgroundPrimary),
  );
  expect(computed(tracks[1]!, "background-color")).toBe(
    resolve("color", colors.colorBackgroundError),
  );
  expect(computed(tracks[2]!, "background-color")).toBe(
    resolve("color", colors.colorBackgroundStrong),
  );
  expect(tracks[0]!.getBoundingClientRect().top).toBe(tracks[1]!.getBoundingClientRect().top);
  expect(tracks[0]!.querySelector("svg")).toBeTruthy();
  expect(tracks[1]!.querySelector("svg")).toBeNull();
  expect(tracks[2]!.firstElementChild?.hasAttribute("data-disabled")).toBe(true);
  await page.getByText("SMS").hover();
  await expect
    .poll(() => computed(tracks[1]!, "background-color"))
    .toBe(resolve("color", colors.colorBackgroundErrorStrongest));
});
