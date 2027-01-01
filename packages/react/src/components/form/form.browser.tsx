import { createRef } from "react";
import { test, expect, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { lightTheme } from "../../tokens/index.ts";
import { Button } from "../button/index.ts";
import { Label } from "../label/index.ts";
import {
  Form,
  FormActions,
  FormControl,
  FormControlTwoColumn,
  FormSection,
  FormSectionDescription,
  FormSectionHeading,
} from "./index.ts";

test("labels, native validation, submission and reset follow the two-column reading order", async () => {
  const submit = vi.fn();
  const reset = vi.fn();
  const form = createRef<HTMLFormElement>();
  const columns = createRef<HTMLDivElement>();
  render(
    <Form
      aria-label="Contact"
      method="post"
      onReset={reset}
      onSubmit={(event) => {
        event.preventDefault();
        submit(Object.fromEntries(new FormData(event.currentTarget)));
      }}
      ref={form}
    >
      <FormSection id="contact">
        <FormSectionHeading>Name</FormSectionHeading>
        <FormSectionDescription id="other">Use your full name.</FormSectionDescription>
        <FormControlTwoColumn ref={columns}>
          <FormControl>
            <Label htmlFor="first">First name</Label>
            <input id="first" name="first" required />
          </FormControl>
          <FormControl>
            <Label htmlFor="last">Last name</Label>
            <input defaultValue="Lee" id="last" name="last" />
          </FormControl>
        </FormControlTwoColumn>
      </FormSection>
      <FormSection disabled>
        <FormSectionHeading>Account</FormSectionHeading>
        <input aria-label="Code" defaultValue="42" name="code" />
      </FormSection>
      <FormActions>
        <Button type="submit" variant="primary">
          Save
        </Button>
        <Button type="reset" variant="secondary">
          Reset
        </Button>
      </FormActions>
    </Form>,
  );
  expect(form.current?.method).toBe("post");
  await expect
    .element(page.getByRole("group", { name: "Name" }))
    .toHaveAccessibleDescription("Use your full name.");
  const first = page.getByRole("textbox", { name: "First name" });
  const last = page.getByRole("textbox", { name: "Last name" });
  const save = page.getByRole("button", { name: "Save" });
  await save.click();
  expect(submit).not.toHaveBeenCalled();
  await expect.element(first).toHaveFocus();
  await first.fill("Alex");
  await userEvent.tab();
  await expect.element(last).toHaveFocus();
  await userEvent.tab();
  await expect.element(save).toHaveFocus();
  await userEvent.keyboard("{Enter}");
  expect(submit).toHaveBeenCalledWith({ first: "Alex", last: "Lee" });
  await page.getByRole("button", { name: "Reset" }).click();
  expect(reset).toHaveBeenCalledOnce();
  await expect.element(first).toHaveValue("");
  await expect.element(last).toHaveValue("Lee");
  await page.getByText("Last name").click();
  await expect.element(last).toHaveFocus();

  const left = columns.current!.firstElementChild!.getBoundingClientRect();
  const right = columns.current!.lastElementChild!.getBoundingClientRect();

  expect(left.top).toBe(right.top);
  expect(left.width).toBeCloseTo(right.width, 1);
  expect(right.left - left.right).toBe(16);
});

test("nested fieldsets keep separate descriptions and default spacing", async () => {
  const root = render(
    <Form>
      <FormSection>
        <FormSectionHeading>Delivery</FormSectionHeading>
        <FormSectionDescription>Choose a destination.</FormSectionDescription>
        <FormSection>
          <FormSectionHeading>Address</FormSectionHeading>
          <FormSectionDescription>Include the city.</FormSectionDescription>
        </FormSection>
      </FormSection>
      <FormSection>
        <FormSectionHeading>Payment</FormSectionHeading>
      </FormSection>
      <FormActions>Actions</FormActions>
    </Form>,
  );

  await expect
    .element(page.getByRole("group", { name: "Delivery" }))
    .toHaveAccessibleDescription("Choose a destination.");
  await expect
    .element(page.getByRole("group", { name: "Address" }))
    .toHaveAccessibleDescription("Include the city.");
  const section = root.firstElementChild!;
  const actions = root.lastElementChild!;

  for (const element of [root, section]) {
    expect(computed(element, "row-gap")).toBe("28px");
    expect(computed(element, "flex-direction")).toBe("column");
  }

  expect(computed(section, "margin-top")).toBe("0px");
  expect(computed(section, "margin-bottom")).toBe("4px");
  expect(computed(section.lastElementChild!, "margin-bottom")).toBe("0px");
  expect(computed(section.querySelector("legend")!, "font-size")).toBe("16px");
  expect(computed(section.children[1]!, "font-size")).toBe("14px");
  expect(computed(section.children[1]!, "line-height")).toBe("20px");
  expect(computed(actions, "column-gap")).toBe("12px");
  expect(computed(actions, "margin-top")).toBe("20px");
});

test("style overrides reach each part", () => {
  const root = render(
    <Form maxWidth="size30" rowGap="space20">
      <FormSection rowGap="space40">
        <FormSectionHeading padding="space20" variant="heading30">
          Delivery
        </FormSectionHeading>
        <FormSectionDescription className="hint" fontSize="fontSize40">
          Choose a day.
        </FormSectionDescription>
        <FormControlTwoColumn columnGap="space20">
          <FormControl flexGrow={0}>Date</FormControl>
        </FormControlTwoColumn>
      </FormSection>
      <FormActions marginTop="space0" style={{ columnGap: "3px" }}>
        Actions
      </FormActions>
    </Form>,
  );

  expect(computed(root, "max-width")).toBe("296px");
  expect(computed(root, "row-gap")).toBe("4px");
  expect(computed(root.querySelector("fieldset")!, "row-gap")).toBe("12px");
  expect(computed(root.querySelector("legend")!, "padding-top")).toBe("4px");
  expect(computed(root.querySelector("legend")!, "font-size")).toBe("20px");
  expect(computed(root.querySelector(".hint")!, "font-size")).toBe("16px");
  const columns = root.querySelector("fieldset")!.lastElementChild!;
  expect(computed(columns, "column-gap")).toBe("4px");
  expect(computed(columns.firstElementChild!, "flex-grow")).toBe("0");
  expect(computed(root.lastElementChild!, "margin-top")).toBe("0px");
  expect(computed(root.lastElementChild!, "column-gap")).toBe("3px");
});

test("flex and grid defaults respect hidden", () => {
  const root = render(
    <div>
      <Form hidden>Form</Form>
      <FormSection hidden>Section</FormSection>
      <FormActions hidden>Actions</FormActions>
      <FormControlTwoColumn hidden>Columns</FormControlTwoColumn>
    </div>,
  );

  for (const element of root.children) {
    expect(computed(element, "display")).toBe("none");
  }
});

test("a section keeps its legend semantics at each heading size", () => {
  const sizes = [
    ["heading10", "32px"],
    ["heading20", "24px"],
    ["heading30", "20px"],
    ["heading40", "16px"],
    ["heading50", "14px"],
    ["heading60", "12px"],
  ] as const;

  const root = render(
    <Form>
      {sizes.map(([variant]) => (
        <FormSection key={variant}>
          <FormSectionHeading variant={variant}>{variant}</FormSectionHeading>
        </FormSection>
      ))}
    </Form>,
  );

  for (const [variant, size] of sizes) {
    const legend = page.getByRole("group", { name: variant }).element().firstElementChild!;
    expect(legend.tagName).toBe("LEGEND");
    expect(computed(legend, "font-size")).toBe(size);
  }

  expect(root.querySelectorAll("fieldset")).toHaveLength(sizes.length);
});

test("the visible legend takes responsive and hover typography", async () => {
  const ref = createRef<HTMLLegendElement>();
  render(
    <FormSection>
      <FormSectionHeading
        _hover={{ color: "colorTextWeak" }}
        className="title"
        fontSize={{ md: "fontSize30" }}
        fontWeight="fontWeightNormal"
        ref={ref}
      >
        <span>Delivery</span>
      </FormSectionHeading>
    </FormSection>,
  );
  const text = page.getByText("Delivery").element();
  const legend = ref.current!;
  expect(legend.tagName).toBe("LEGEND");
  expect(legend.classList.contains("title")).toBe(true);
  await page.viewport(320, 600);
  expect(computed(text, "font-size")).toBe("16px");
  expect(computed(text, "font-weight")).toBe("400");
  expect(computed(legend, "margin-bottom")).toBe("8px");
  await page.viewport(1024, 600);
  expect(computed(text, "font-size")).toBe("14px");
  await userEvent.hover(legend);
  expect(computed(text, "color")).toBe(resolve("color", lightTheme.textColors.colorTextWeak));
});

test("inline styles take precedence over the legend variant and style props", () => {
  render(
    <FormSection>
      <FormSectionHeading
        color="colorTextWeak"
        fontSize="fontSize30"
        style={{ color: "red", fontSize: 37, fontWeight: 300 }}
        variant="heading30"
      >
        <span>Personal information</span>
      </FormSectionHeading>
    </FormSection>,
  );
  const text = page.getByText("Personal information").element();
  expect(computed(text, "color")).toBe("rgb(255, 0, 0)");
  expect(computed(text, "font-size")).toBe("37px");
  expect(computed(text, "font-weight")).toBe("300");
});

test("a hidden legend stays hidden", () => {
  const section = render(
    <FormSection>
      <FormSectionHeading hidden>Delivery</FormSectionHeading>
    </FormSection>,
  );

  expect(computed(section.firstElementChild!, "display")).toBe("none");
});
