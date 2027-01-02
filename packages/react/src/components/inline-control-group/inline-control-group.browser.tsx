import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render } from "../../../browser-setup/render.ts";
import { InlineControlGroup } from "./index.ts";

test("the first legend names the group and both messages extend its description", async () => {
  const ref = createRef<HTMLFieldSetElement>();
  const click = vi.fn();
  render(
    <>
      <span id="context">Compte.</span>
      <InlineControlGroup
        aria-describedby="context"
        errorText={<strong>Choix manquant.</strong>}
        helpText="Choisissez une fonction."
        i18nRequiredLabel="Obligatoire"
        legend="Fonctions"
        onClick={click}
        ref={ref}
        required
      >
        <label>
          <input type="checkbox" /> Appels
        </label>
      </InlineControlGroup>
    </>,
  );
  const group = page.getByRole("group", { exact: true, name: "Obligatoire Fonctions" });
  await expect
    .element(group)
    .toHaveAccessibleDescription("Compte. Choisissez une fonction. Choix manquant.");
  expect(group.element()).toBe(ref.current);
  expect(ref.current?.firstElementChild?.tagName).toBe("LEGEND");
  expect(ref.current?.querySelector("[title]")?.getAttribute("title")).toBe("Obligatoire");
  await userEvent.tab();
  const input = page.getByRole("checkbox", { name: "Appels" });
  await expect.element(input).toHaveFocus();
  await userEvent.keyboard(" ");
  await expect.element(input).toBeChecked();
  expect(click).toHaveBeenCalledOnce();
});

test("hidden groups stay hidden and disabled choices skip focus and submission", async () => {
  const form = render(
    <form>
      <InlineControlGroup display="flex" hidden legend="Hidden">
        <input aria-label="SMS" type="checkbox" />
      </InlineControlGroup>
      <InlineControlGroup disabled legend="Disabled">
        <input aria-label="Voice" defaultChecked name="voice" type="checkbox" />
      </InlineControlGroup>
      <button type="submit">Save</button>
    </form>,
  );

  expect(computed(form.firstElementChild!, "display")).toBe("none");
  await expect.element(page.getByRole("checkbox", { name: "Voice" })).toBeDisabled();
  await userEvent.tab();
  await expect.element(page.getByRole("button")).toHaveFocus();
  expect(new FormData(document.querySelector("form")!).has("voice")).toBe(false);
});

test("vertical fields stretch and text, fragments and hidden children leave one gap", () => {
  const group = render(
    <InlineControlGroup legend="Usage" lineHeight="lineHeight30">
      Total {3}
      <>
        <span hidden>Hidden</span>
        <span>Details</span>
        {null}
        <span>More</span>
      </>
    </InlineControlGroup>,
  );

  const set = group.lastElementChild!;
  const list = set.firstElementChild!;
  expect(group.getAttribute("data-paste-element")).toBe("INLINE_CONTROL_GROUP");
  expect(list.textContent).toContain("Total 3");

  const [first, last] = [...list.querySelectorAll("span:not([hidden])")].map((item) =>
    item.parentElement!.getBoundingClientRect(),
  );

  expect(first!.width).toBe(list.getBoundingClientRect().width);
  expect(first!.top - list.getBoundingClientRect().top - first!.height).toBe(12);
  expect(last!.top - first!.bottom).toBe(12);
  expect(computed(set, "margin-inline-end")).toBe("4px");
});

test("horizontal choices wrap with no gap for hidden fields", () => {
  const group = render(
    <InlineControlGroup legend="Channels" orientation="horizontal" style={{ width: 128 }}>
      <span style={{ display: "block", width: 50 }}>One</span>
      <span hidden>Hidden</span>
      <span style={{ display: "block", width: 50 }}>Two</span>
      <span style={{ display: "block", width: 50 }}>Three</span>
    </InlineControlGroup>,
  );

  const [one, two, three] = [...group.querySelectorAll("div > span:not([hidden])")].map((item) =>
    item.getBoundingClientRect(),
  );

  expect(two!.left - one!.right).toBe(24);
  expect(three!.left).toBe(one!.left);
  expect(three!.top - one!.bottom).toBe(12);
});

test("picker fields share the row and preserve custom hooks and responsive overrides", async () => {
  const group = render(
    <InlineControlGroup
      className="plans"
      element="PLAN"
      errorText="Select a plan."
      fieldStyleProps={{ marginTop: "space40" }}
      legend="Plan"
      orientation="horizontal"
      padding={["space0", "space40"]}
      style={{ margin: 3 }}
    >
      <span>Free</span>
      <span>
        Business
        <br />
        Plus
      </span>
    </InlineControlGroup>,
  );

  expect(group.classList.contains("plans")).toBe(true);
  expect(computed(group, "margin")).toBe("3px");
  await page.viewport(399, 600);
  expect(computed(group, "padding")).toBe("0px");
  await page.viewport(400, 600);
  expect(computed(group, "padding")).toBe("12px");
  const set = group.querySelector('[data-paste-element="PLAN_SET"]')!;

  const [a, b] = [...set.querySelectorAll('[data-paste-element="PLAN_FIELD"]')].map((item) =>
    item.getBoundingClientRect(),
  );

  expect(a!.width).toBe(b!.width);
  expect(a!.height).toBe(b!.height);
  expect(b!.left - a!.right).toBe(8);
  expect(
    computed(set.querySelector('[data-paste-element="PLAN_ERROR_TEXT_WRAPPER"]')!, "margin-top"),
  ).toBe("12px");
});

test("stacked picker spacing changes between fields without moving the first field", async () => {
  const group = render(
    <InlineControlGroup fieldStyleProps={{ marginTop: ["space30", "space60"] }} legend="Plan">
      <span>Free</span>
      <span>Business</span>
    </InlineControlGroup>,
  );

  const list = group.lastElementChild!.firstElementChild!;

  await page.viewport(399, 600);
  expect(computed(list, "margin-top")).toBe("12px");
  expect(computed(list, "row-gap")).toBe("8px");
  await page.viewport(400, 600);
  expect(computed(list, "margin-top")).toBe("12px");
  expect(computed(list, "row-gap")).toBe("20px");
});

test("picker styles reach fragment fields and one responsive gap separates visible choices in RTL", async () => {
  const group = render(
    <InlineControlGroup
      dir="rtl"
      fieldStyleProps={{
        _hover: { paddingTop: "space70" },
        display: "grid",
        marginRight: ["space50", "space60"],
        marginTop: "space20",
        padding: ["space20", "space30"],
      }}
      legend="Plan"
      orientation="horizontal"
      padding="space40"
    >
      <>
        <span>Free</span>
        <span hidden>Unavailable</span>
        <span>Business</span>
      </>
    </InlineControlGroup>,
  );

  const list = group.lastElementChild!.firstElementChild!;
  const first = list.firstElementChild!;
  const last = list.lastElementChild!;

  for (const [width, padding, gap] of [
    [399, "4px", 16],
    [400, "8px", 20],
  ] as const) {
    await page.viewport(width, 600);
    expect(computed(group, "padding")).toBe("12px");
    expect(computed(list, "margin-top")).toBe("4px");

    for (const field of [first, last]) {
      expect(computed(field, "padding")).toBe(padding);
      expect(computed(field, "display")).toBe("grid");
      expect(computed(field, "margin-right")).toBe("0px");
    }

    const a = first.getBoundingClientRect();
    const b = last.getBoundingClientRect();

    expect(a.width).toBe(b.width);
    expect(a.left - b.right).toBe(gap);
    expect(a.right).toBe(list.getBoundingClientRect().right);
    expect(b.left).toBe(list.getBoundingClientRect().left);
  }

  await userEvent.hover(last);
  expect(computed(last, "padding-top")).toBe("24px");
});
