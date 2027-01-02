import { createRef, useState } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { lightTheme } from "../../tokens/index.ts";
import { FormPill, FormPillGroup, useFormPillState } from "./index.ts";

function Products({ dir = "ltr", tree = false }: { dir?: string; tree?: boolean }) {
  const state = useFormPillState();
  const [items, setItems] = useState(["Voice", "Video", "Verify"]);
  const [selection, select] = useState<string>();

  return (
    <FormPillGroup
      {...state}
      aria-label="Products"
      dir={dir}
      i18nKeyboardControls="Use arrows. Enter selects. Delete removes."
      variant={tree ? "tree" : "listbox"}
    >
      {items.map((item) => (
        <FormPill
          key={item}
          {...state}
          onDismiss={() => setItems(items.filter((value) => value !== item))}
          onSelect={() => select(selection === item ? undefined : item)}
          selected={selection === item}
        >
          {item}
        </FormPill>
      ))}
    </FormPillGroup>
  );
}

test.each([false, true])(
  "one tab stop, looping, selection and final removal (tree %s)",
  async (tree) => {
    render(
      <>
        <Products tree={tree} />
        <button type="button">After</button>
      </>,
    );
    const group = page.getByRole(tree ? "tree" : "listbox", { name: "Products" });
    const items = group.getByRole(tree ? "treeitem" : "option");
    const [first, second, last] = items.elements();
    expect(first!.tagName).toBe(tree ? "DIV" : "BUTTON");
    await userEvent.tab();
    expect(first).toHaveFocus();
    await userEvent.keyboard("{ArrowLeft}");
    expect(last).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    expect(last).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard(" ");
    expect(last).toHaveAttribute("aria-selected", "false");
    await userEvent.keyboard("{Delete}");
    expect(first).toHaveFocus();
    await userEvent.keyboard("{Backspace}");
    expect(second).toHaveFocus();
    await userEvent.keyboard("{Delete}");
    await expect.element(group).toHaveFocus();
    await userEvent.tab();
    await expect.element(page.getByRole("button", { name: "After" })).toHaveFocus();
  },
);

test("removing the middle item with the pointer keeps focus inside its RTL group", async () => {
  render(
    <>
      <Products dir="rtl" />
      <Products tree />
    </>,
  );
  const [first, middle, last] = page.getByRole("option").elements();
  await userEvent.tab();
  await userEvent.keyboard("{ArrowLeft}");
  expect(middle).toHaveFocus();
  await userEvent.keyboard("{ArrowRight}");
  expect(first).toHaveFocus();
  const close = middle!.querySelector("[data-close]")!;
  expect(close.getBoundingClientRect().left).toBeCloseTo(middle!.getBoundingClientRect().left);
  await userEvent.click(close);
  expect(last).toHaveFocus();
  await userEvent.keyboard("{ArrowLeft}");
  expect(first).toHaveFocus();
  await userEvent.tab();
  expect(page.getByRole("treeitem").elements()[0]).toHaveFocus();
});

test("translated errors, descriptions, disabled actions, refs and native hiding", async () => {
  const group = createRef<HTMLDivElement>();
  const item = createRef<HTMLButtonElement>();
  const action = vi.fn();

  function Example() {
    const state = useFormPillState();

    return (
      <>
        <span id="hint">Choix</span>
        <FormPillGroup
          {...state}
          aria-describedby="hint"
          aria-label="Sports"
          display="inline-flex"
          i18nKeyboardControls="Utilisez les flèches."
          ref={group}
          size="large"
        >
          <FormPill {...state} display="flex" hidden>
            Invisible
          </FormPill>
          <FormPill
            {...state}
            disabled
            i18nErrorLabel="Erreur"
            onDismiss={action}
            onSelect={action}
            ref={item}
            variant="error"
          >
            Tennis
          </FormPill>
          <FormPill
            {...state}
            _hover={{ color: "colorTextError" }}
            backgroundColor="colorBackgroundNew"
            className="winter"
            element="SKI"
            onSelect={action}
            style={{ letterSpacing: 2 }}
          >
            Ski
          </FormPill>
        </FormPillGroup>
      </>
    );
  }

  render(<Example />);
  expect(group.current).toHaveAccessibleDescription("Choix Utilisez les flèches.");
  expect(computed(group.current!, "display")).toBe("inline-flex");
  expect(computed(group.current!, "gap")).toBe(resolve("gap", lightTheme.spacings.space30));
  expect(group.current!.querySelector("[hidden]")).not.toBeVisible();
  expect(item.current).toHaveAccessibleName("Erreur Tennis");
  expect(item.current!.querySelector("[data-close]")).toBeNull();
  expect(computed(item.current!, "height")).toBe("28px");
  await userEvent.tab();
  expect(item.current).toHaveFocus();
  await userEvent.keyboard("{Enter}{Delete}{Backspace} ");
  expect(action).not.toHaveBeenCalled();
  const ski = page.getByRole("option", { name: "Ski" });
  await userEvent.hover(ski);
  expect(ski.element()).toHaveAttribute("data-paste-element", "SKI");
  expect(ski.element()).toHaveClass("winter");
  expect(computed(ski.element(), "letter-spacing")).toBe("2px");
  expect(computed(ski.element(), "background-color")).toBe(
    resolve("background-color", lightTheme.backgroundColors.colorBackgroundNew),
  );
  expect(computed(ski.element(), "color")).toBe(
    resolve("color", lightTheme.textColors.colorTextError),
  );
  await userEvent.click(ski);
  expect(action).toHaveBeenCalledOnce();
  group.current!.hidden = true;
  expect(group.current).not.toBeVisible();
});

test.each(["ltr", "rtl"])("pills wrap, truncate and keep equal gaps in %s", (dir) => {
  function Example() {
    const state = useFormPillState();

    return (
      <FormPillGroup
        {...state}
        aria-label="Products"
        data-target=""
        dir={dir}
        i18nKeyboardControls="Use arrows."
        style={{ width: 160 }}
      >
        <FormPill {...state}>SMS</FormPill>
        <FormPill {...state}>MMS</FormPill>
        <FormPill {...state} onDismiss={vi.fn()}>
          Engagement Intelligence Platform
        </FormPill>
      </FormPillGroup>
    );
  }

  const group = render(<Example />);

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

test("controlled selection, error styling and focus callbacks", async () => {
  const focus = vi.fn();
  const blur = vi.fn();

  function Example() {
    const state = useFormPillState({ currentId: "voice" });
    const [selected, setSelected] = useState(false);

    return (
      <FormPillGroup {...state} aria-label="Products" i18nKeyboardControls="Use arrows and Enter.">
        <FormPill {...state}>Video</FormPill>
        <FormPill
          {...state}
          i18nErrorLabel="Error"
          id="voice"
          onBlur={blur}
          onFocus={focus}
          onSelect={() => setSelected(!selected)}
          selected={selected}
          variant="error"
        >
          Voice
        </FormPill>
      </FormPillGroup>
    );
  }

  render(<Example />);
  const voice = page.getByRole("option", { name: "Error Voice" });
  await userEvent.tab();
  await expect.element(voice).toHaveFocus();
  expect(focus).toHaveBeenCalledOnce();
  await userEvent.hover(voice);
  expect(computed(voice.element(), "box-shadow")).toBe(
    resolve("box-shadow", lightTheme.boxShadows.shadowFocus),
  );
  await userEvent.keyboard("{Enter}");
  expect(computed(voice.element(), "background-color")).toBe(
    resolve("background-color", lightTheme.backgroundColors.colorBackgroundErrorStrongest),
  );
  await userEvent.unhover(voice);
  expect(computed(voice.element(), "background-color")).toBe(
    resolve("background-color", lightTheme.backgroundColors.colorBackgroundError),
  );
  await userEvent.keyboard("{Home}");
  expect(blur).toHaveBeenCalledOnce();
  await userEvent.keyboard("{End}");
  await expect.element(voice).toHaveFocus();
});

test("a combobox can name selected values and keep pill clicks out of its input", async () => {
  const activate = vi.fn();

  function SelectedValues() {
    const state = useFormPillState({ baseId: "recipients" });
    const [show, setShow] = useState(true);

    return (
      <>
        <span id="instructions">Delete removes a recipient.</span>
        <FormPillGroup
          {...state}
          aria-describedby="instructions"
          aria-label="Recipients"
          display="flex"
          i18nKeyboardControls=""
          onClick={activate}
        >
          {show && (
            <FormPill
              {...state}
              onDismiss={(event) => {
                event.stopPropagation();
                setShow(false);
              }}
              onSelect={(event) => event.stopPropagation()}
            >
              Cameron
            </FormPill>
          )}
          <FormPill {...state} id="alex">
            Alex
          </FormPill>
        </FormPillGroup>
        <input aria-label="Add recipient" onKeyDown={() => state.move("alex")} />
      </>
    );
  }

  render(<SelectedValues />);
  const group = page.getByRole("listbox", { name: "Recipients" });
  await expect.element(group).toHaveAccessibleDescription("Delete removes a recipient.");
  const pill = page.getByRole("option", { name: "Cameron" });
  await userEvent.click(pill);
  await userEvent.click(pill.element().querySelector("[data-close]")!);
  expect(activate).not.toHaveBeenCalled();
  await userEvent.tab();
  await expect.element(page.getByRole("textbox")).toHaveFocus();
  await userEvent.keyboard("{ArrowLeft}");
  await expect.element(page.getByRole("option", { name: "Alex" })).toHaveFocus();
});
