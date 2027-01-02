import { I18nProvider } from "react-aria-components/I18nProvider";
import { createRef, useState, useRef } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { lightTheme } from "../../tokens/index.ts";
import { FormPill, FormPillGroup } from "./index.ts";

function Products() {
  const [items, setItems] = useState(["Voice", "Video", "Verify"]);
  const input = useRef<HTMLInputElement>(null);

  return (
    <>
      <FormPillGroup
        aria-label="Products"
        i18nKeyboardControls="Use arrows. Space selects. Delete removes."
        selectionMode="multiple"
      >
        {items.map((name) => (
          <FormPill
            id={name}
            key={name}
            onDismiss={() => {
              if (items.length === 1) {
                input.current?.focus();
              }

              setItems(items.filter((item) => item !== name));
            }}
          >
            {name}
          </FormPill>
        ))}
      </FormPillGroup>
      <input aria-label="Add product" ref={input} />
    </>
  );
}

test("removal keeps focus in the collection then returns it to the input", async () => {
  render(<Products />);
  const [, middle] = page.getByRole("option").elements();
  await userEvent.tab();
  await expect.element(page.getByRole("option", { name: "Voice" })).toHaveFocus();
  await userEvent.keyboard("{ArrowRight}");
  expect(middle).toHaveFocus();
  await userEvent.keyboard(" ");
  expect(middle).toHaveAttribute("aria-selected", "true");
  await userEvent.keyboard("{Delete}");
  await expect.element(page.getByRole("option", { name: "Verify" })).toHaveFocus();
  await userEvent.keyboard("{Backspace}");
  await expect.element(page.getByRole("option", { name: "Voice" })).toHaveFocus();
  await userEvent.keyboard("{Delete}");
  await expect.element(page.getByRole("textbox")).toHaveFocus();
});

test("pointer removal does not toggle selection", async () => {
  const change = vi.fn();
  const dismiss = vi.fn();
  render(
    <FormPillGroup
      aria-label="Products"
      i18nKeyboardControls="Delete"
      onSelectionChange={change}
      selectionMode="multiple"
    >
      <FormPill id="voice" onDismiss={dismiss}>
        Voice
      </FormPill>
    </FormPillGroup>,
  );
  const pill = page.getByRole("option");
  await userEvent.click(pill.element().querySelector("[data-close]")!);
  expect(dismiss).toHaveBeenCalledOnce();
  expect(change).not.toHaveBeenCalled();
  await userEvent.click(pill);
  expect(change).toHaveBeenCalledOnce();
});

test.each(["ltr", "rtl"])("pills wrap, truncate and keep equal gaps in %s", (dir) => {
  function Example() {
    return (
      <FormPillGroup
        aria-label="Products"
        data-target=""
        dir={dir}
        i18nKeyboardControls="Use arrows."
        style={{ width: 160 }}
      >
        <FormPill>SMS</FormPill>
        <FormPill>MMS</FormPill>
        <FormPill onDismiss={vi.fn()}>Engagement Intelligence Platform</FormPill>
      </FormPillGroup>
    );
  }

  render(<Example />);
  const group = page.getByRole("listbox").element();

  const [first, second, last] = page
    .getByRole("option")
    .elements()
    .map((item) => item.getBoundingClientRect());

  const gap = Number.parseFloat(resolve("gap", lightTheme.spacings.space20));
  expect(dir === "rtl" ? first!.left - second!.right : second!.left - first!.right).toBeCloseTo(
    gap,
  );
  expect(last!.top - first!.bottom).toBeCloseTo(gap);
  expect(group.scrollWidth).toBeLessThanOrEqual(group.clientWidth);
  const text = group.querySelector('[title="Engagement Intelligence Platform"]')!;
  expect(text.scrollWidth).toBeGreaterThan(text.clientWidth);
});

test("dynamic collections use IDs, disabled keys, translated errors and render props", async () => {
  const group = createRef<HTMLDivElement>();
  const option = createRef<HTMLDivElement>();
  const dismiss = vi.fn();
  render(
    <>
      <span id="hint">Choix</span>
      <FormPillGroup
        aria-describedby="hint"
        aria-label="Sports"
        defaultSelectedKeys={[1]}
        disabledKeys={[2]}
        display="inline-flex"
        i18nKeyboardControls="Utilisez les flèches."
        items={[
          { id: 1, name: "Tennis" },
          { id: 2, name: "Ski" },
        ]}
        ref={group}
        selectionMode="multiple"
        size="large"
      >
        {(item) => (
          <FormPill
            className={({ isSelected }) => (isSelected ? "chosen" : "other")}
            i18nErrorLabel="Erreur"
            onDismiss={dismiss}
            ref={item.id === 1 ? option : undefined}
            textValue={item.name}
            variant="error"
          >
            {() => item.name}
          </FormPill>
        )}
      </FormPillGroup>
    </>,
  );
  expect(group.current).toHaveAccessibleDescription("Choix Utilisez les flèches.");
  expect(group.current?.tagName).toBe("DIV");
  expect(option.current?.tagName).toBe("DIV");
  expect(option.current).toHaveAccessibleName("Erreur Tennis");
  expect(option.current).toHaveClass("chosen");
  expect(computed(group.current!, "display")).toBe("inline-flex");
  expect(computed(group.current!, "gap")).toBe(resolve("gap", lightTheme.spacings.space30));
  expect(computed(option.current!, "height")).toBe("28px");
  expect(computed(option.current!, "background-color")).toBe(
    resolve("background-color", lightTheme.backgroundColors.colorBackgroundError),
  );
  const ski = page.getByRole("option", { name: "Erreur Ski" }).element();
  expect(ski).toHaveAttribute("aria-disabled", "true");
  expect(ski.querySelector("[data-close]")).toBeNull();
});

test("native hidden and consumer styles reach both parts", async () => {
  render(
    <>
      <FormPillGroup
        aria-label="Hidden"
        display="flex"
        hidden
        i18nKeyboardControls="Hidden instructions"
      >
        <FormPill>Voice</FormPill>
      </FormPillGroup>
      <FormPillGroup
        aria-label="Visible"
        element="PRODUCTS"
        gap={["space30", "space40"]}
        i18nKeyboardControls="Arrows"
        selectionMode="multiple"
      >
        <FormPill display="flex" hidden>
          Video
        </FormPill>
        <FormPill
          _hover={{ color: "colorTextError" }}
          backgroundColor="colorBackgroundNew"
          element="SMS"
          style={{ letterSpacing: 2 }}
        >
          SMS
        </FormPill>
      </FormPillGroup>
    </>,
  );
  expect(page.getByText("Hidden instructions").element()).not.toBeVisible();
  expect(document.querySelector("[hidden][role=listbox]")).not.toBeVisible();
  const group = page.getByRole("listbox").element();
  expect(group).toHaveAttribute("data-paste-element", "PRODUCTS");
  expect(computed(group, "gap")).toBe(resolve("gap", lightTheme.spacings.space40));
  const sms = page.getByRole("option");
  await userEvent.hover(sms);
  expect(sms.element()).toHaveAttribute("data-paste-element", "SMS");
  expect(computed(sms.element(), "letter-spacing")).toBe("2px");
  expect(computed(sms.element(), "background-color")).toBe(
    resolve("background-color", lightTheme.backgroundColors.colorBackgroundNew),
  );
  expect(computed(sms.element(), "color")).toBe(
    resolve("color", lightTheme.textColors.colorTextError),
  );
});

test("removing the first pill by pointer focuses its successor", async () => {
  render(<Products />);
  const first = page.getByRole("option", { name: "Voice" });
  await userEvent.click(first.element().querySelector("[data-close]")!);
  await expect.element(page.getByRole("option", { name: "Video" })).toHaveFocus();
});

test("wrap and action handling stay in their own group", async () => {
  const action = vi.fn();
  const link = createRef<HTMLAnchorElement>();
  render(
    <>
      <FormPillGroup aria-label="Filters" i18nKeyboardControls="Enter opens" onAction={action}>
        <FormPill id="first">First</FormPill>
        <FormPill id="last">Last</FormPill>
      </FormPillGroup>
      <FormPillGroup aria-label="Links" i18nKeyboardControls="Enter follows">
        <FormPill href="#next" ref={link}>
          Next
        </FormPill>
      </FormPillGroup>
    </>,
  );
  await userEvent.tab();
  await userEvent.keyboard("{ArrowLeft}{Enter}");
  expect(action).toHaveBeenCalledWith("last");
  await userEvent.tab();
  expect(link.current?.tagName).toBe("A");
  expect(link.current).toHaveFocus();
});

test("RTL navigation skips disabled keys and respects shouldFocusWrap", async () => {
  render(
    <I18nProvider locale="ar">
      <FormPillGroup
        aria-label="رياضة"
        dir="rtl"
        i18nKeyboardControls="استخدم الأسهم"
        shouldFocusWrap={false}
      >
        <FormPill>تنس</FormPill>
        <FormPill isDisabled>سباحة</FormPill>
        <FormPill>جري</FormPill>
      </FormPillGroup>
    </I18nProvider>,
  );
  await userEvent.tab();
  await userEvent.keyboard("{ArrowLeft}{ArrowLeft}");
  await expect.element(page.getByRole("option", { name: "جري" })).toHaveFocus();
  await userEvent.keyboard("{ArrowRight}");
  await expect.element(page.getByRole("option", { name: "تنس" })).toHaveFocus();
});

function Filters() {
  const [hidden, setHidden] = useState(true);

  return (
    <FormPillGroup
      aria-label="Filters"
      i18nKeyboardControls="Use arrows"
      onAction={() => setHidden(!hidden)}
    >
      <FormPill id="first">First</FormPill>
      <FormPill hidden={hidden} id="middle">
        Middle
      </FormPill>
      <FormPill id="last">Last</FormPill>
    </FormPillGroup>
  );
}

test("arrows skip hidden items, wrap and follow visibility changes", async () => {
  render(<Filters />);
  const first = page.getByRole("option", { name: "First" });
  const last = page.getByRole("option", { name: "Last" });
  await userEvent.tab();
  await userEvent.keyboard("{ArrowRight}");
  await expect.element(last).toHaveFocus();
  await userEvent.keyboard("{ArrowLeft}");
  await expect.element(first).toHaveFocus();
  await userEvent.keyboard("{ArrowLeft}");
  await expect.element(last).toHaveFocus();
  await userEvent.keyboard("{ArrowRight}");
  await expect.element(first).toHaveFocus();
  await userEvent.keyboard("{Enter}{ArrowRight}");
  await expect.element(page.getByRole("option", { name: "Middle" })).toHaveFocus();
  await userEvent.keyboard("{Enter}");
  await expect.element(last).toHaveFocus();
  await userEvent.keyboard("{ArrowLeft}");
  await expect.element(first).toHaveFocus();
});

test("group actions style enabled pills and respect custom styles", async () => {
  render(
    <FormPillGroup aria-label="Filters" i18nKeyboardControls="Press Enter" onAction={vi.fn()}>
      <FormPill>Voice</FormPill>
      <FormPill isDisabled>Video</FormPill>
      <FormPill _hover={{ color: "colorTextError" }} cursor="help">
        Verify
      </FormPill>
    </FormPillGroup>,
  );
  const voice = page.getByRole("option", { name: "Voice" });
  await userEvent.hover(voice);
  expect(computed(voice.element(), "cursor")).toBe("pointer");
  expect(computed(voice.element(), "color")).toBe(
    resolve("color", lightTheme.textColors.colorTextPrimaryStronger),
  );
  const video = page.getByRole("option", { name: "Video" });
  await userEvent.hover(video);
  expect(computed(video.element(), "cursor")).toBe("not-allowed");
  expect(computed(video.element(), "color")).toBe(
    resolve("color", lightTheme.textColors.colorText),
  );
  const verify = page.getByRole("option", { name: "Verify" });
  await userEvent.hover(verify);
  expect(computed(verify.element(), "cursor")).toBe("help");
  expect(computed(verify.element(), "color")).toBe(
    resolve("color", lightTheme.textColors.colorTextError),
  );
});

test("Box dimensions include padding and borders without a reset", () => {
  render(
    <FormPillGroup
      aria-label="Plans"
      borderStyle="solid"
      borderWidth="borderWidth20"
      className={() => "plans"}
      defaultSelectedKeys={["pro"]}
      height="sizeSquare200"
      i18nKeyboardControls="Use Space"
      padding="space30"
      selectionMode="multiple"
      style={() => ({ letterSpacing: 1 })}
      width="size20"
    >
      <FormPill
        borderStyle="solid"
        borderWidth="borderWidth20"
        className={() => "plan"}
        height="sizeSquare130"
        id="pro"
        paddingBlock="space30"
        render={(dom, state) =>
          "href" in dom ? <a {...dom} /> : <div {...dom} data-plan={state.isSelected} />
        }
        style={({ isSelected }) => ({ letterSpacing: isSelected ? 2 : 0 })}
        width="size10"
      >
        Pro
      </FormPill>
    </FormPillGroup>,
  );
  expect(computed(document.body, "box-sizing")).toBe("content-box");
  const group = page.getByRole("listbox").element();
  const pill = page.getByRole("option").element();
  expect(group).toHaveClass("plans");
  expect(pill).toHaveClass("plan");
  expect(pill).toHaveAttribute("data-plan", "true");
  expect(computed(group, "letter-spacing")).toBe("1px");
  expect(computed(pill, "letter-spacing")).toBe("2px");

  for (const part of [group, pill]) {
    expect(computed(part, "border-top-width")).not.toBe("0px");
    expect(computed(part, "padding-top")).not.toBe("0px");
    expect(computed(part, "box-sizing")).toBe("border-box");
  }

  expect(group.getBoundingClientRect()).toMatchObject({ height: 76, width: 192 });
  expect(pill.getBoundingClientRect()).toMatchObject({ height: 48, width: 88 });
});
