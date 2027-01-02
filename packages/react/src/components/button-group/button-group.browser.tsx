import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { lightTheme } from "../../tokens/index.ts";
import { Button } from "../button/index.ts";
import { ButtonGroup } from "./index.ts";

function layer(button: Element) {
  return Number(computed(button, "z-index"));
}

const actions = (
  <>
    <Button variant="secondary">Add</Button>
    <Button variant="secondary">Edit</Button>
    <Button variant="destructive_secondary">Delete</Button>
  </>
);

test("a named group keeps DOM order, skips disabled actions and leaves arrow keys alone", async () => {
  const ref = createRef<HTMLDivElement>();
  const add = vi.fn();
  const edit = vi.fn();
  const exportFile = vi.fn();
  const remove = vi.fn();

  const group = render(
    <ButtonGroup aria-label="Files" attached ref={ref}>
      <Button onPress={add}>Add</Button>
      <Button disabled onPress={edit}>
        Edit
      </Button>
      <Button loading onPress={exportFile}>
        Export
      </Button>
      <Button onPress={remove}>Delete</Button>
    </ButtonGroup>,
  );

  expect(ref.current).toBe(group);
  await expect.element(page.getByRole("group", { name: "Files" })).toBeVisible();
  const [first, disabled, loading, last] = group.querySelectorAll("button");
  await userEvent.tab();
  expect(document.activeElement).toBe(first);
  await userEvent.keyboard("{ArrowRight}{Enter}");
  expect(add).toHaveBeenCalledTimes(1);
  expect(disabled!.disabled).toBe(true);
  disabled!.click();
  expect(edit).not.toHaveBeenCalled();
  await userEvent.tab();
  expect(document.activeElement).toBe(loading);
  await userEvent.keyboard("{Enter}");
  expect(exportFile).not.toHaveBeenCalled();
  await userEvent.tab();
  expect(document.activeElement).toBe(last);
  await userEvent.keyboard("[Space]");
  expect(remove).toHaveBeenCalledTimes(1);
  await userEvent.click(first!);
  expect(add).toHaveBeenCalledTimes(2);
});

test.each(["ltr", "rtl"])("attached buttons keep the outside corners in %s", (dir) => {
  const group = render(
    <ButtonGroup attached dir={dir} justifyContent="center" style={{ width: 100 }}>
      {actions}
    </ButtonGroup>,
  );

  const [start, middle, end] = group.querySelectorAll("button");
  expect(computed(group, "justify-content")).toBe(resolve("justify-content", "flex-start"));
  expect(computed(group, "flex-wrap")).toBe("nowrap");
  expect(computed(group, "column-gap")).toBe("1px");
  expect(start!.offsetTop).toBe(end!.offsetTop);
  const left = dir === "rtl" ? end! : start!;
  const right = dir === "rtl" ? start! : end!;

  for (const edge of ["top", "bottom"]) {
    expect(computed(left, `border-${edge}-left-radius`)).not.toBe("0px");
    expect(computed(left, `border-${edge}-right-radius`)).toBe("0px");
    expect(computed(right, `border-${edge}-left-radius`)).toBe("0px");
    expect(computed(right, `border-${edge}-right-radius`)).not.toBe("0px");
  }

  expect(computed(middle!, "border-radius")).toBe("0px");
});

test("focus paints over both neighbors, including pressed and hovered buttons", async () => {
  const group = render(
    <ButtonGroup aria-label="Format" attached>
      <Button aria-pressed variant="secondary">
        Bold
      </Button>
      <Button variant="secondary">Italic</Button>
      <Button variant="secondary">Underline</Button>
      <Button aria-pressed disabled>
        Strike
      </Button>
    </ButtonGroup>,
  );

  const [pressed, focused, hovered, disabled] = group.querySelectorAll("button");
  expect(layer(pressed!)).toBeGreaterThan(layer(focused!));
  expect(layer(disabled!)).toBeLessThan(layer(focused!));
  await userEvent.tab();
  await userEvent.tab();
  await userEvent.hover(hovered!);
  expect(document.activeElement).toBe(focused);
  expect(layer(hovered!)).toBe(layer(pressed!));
  expect(layer(focused!)).toBeGreaterThan(layer(pressed!));
  await expect
    .poll(() => computed(focused!, "box-shadow"))
    .toBe(resolve("box-shadow", lightTheme.boxShadows.shadowFocusShadowBorder));
});

test.each([undefined, "center", "flex-end", "space-between"] as const)(
  "separated actions wrap and align at %s",
  (justifyContent) => {
    const group = render(
      <ButtonGroup justifyContent={justifyContent} style={{ width: 110 }}>
        {actions}
      </ButtonGroup>,
    );

    expect(computed(group, "display")).toBe("inline-flex");
    expect(computed(group, "justify-content")).toBe(
      resolve("justify-content", justifyContent ?? "flex-start"),
    );
    expect(computed(group, "gap")).toBe(resolve("gap", lightTheme.spacings.space40));
    const [first, second] = group.querySelectorAll("button");
    expect(second!.offsetTop).toBeGreaterThan(first!.offsetTop);
    expect(computed(first!, "border-radius")).not.toBe("0px");
  },
);

test("group and action overrides stay independent", () => {
  const group = render(
    <ButtonGroup className="files" columnGap="space20" style={{ rowGap: 17 }}>
      <Button paddingX="space60">Add</Button>
      <Button>Edit</Button>
    </ButtonGroup>,
  );

  expect(group.classList.contains("files")).toBe(true);
  expect(computed(group, "column-gap")).toBe(resolve("column-gap", lightTheme.spacings.space20));
  expect(computed(group, "row-gap")).toBe("17px");
  expect(computed(group.children[0]!, "padding-left")).toBe(
    resolve("padding-left", lightTheme.spacings.space60),
  );
  expect(computed(group.children[1]!, "padding-left")).toBe(
    resolve("padding-left", lightTheme.spacings.space40),
  );
});

test("hidden groups take no space even with a display override", () => {
  const group = render(
    <ButtonGroup display="flex" hidden>
      {actions}
    </ButtonGroup>,
  );

  expect(computed(group, "display")).toBe("none");
});

test("attached styles stay on direct actions and leave standalone buttons unchanged", () => {
  const container = render(
    <div>
      <ButtonGroup aria-label="Files" attached data-actions="files">
        {actions}
      </ButtonGroup>
      <Button variant="secondary">Cancel</Button>
    </div>,
  );

  const group = container.querySelector('[data-actions="files"]')!;
  const standalone = container.lastElementChild!;
  expect(group).toBeInstanceOf(HTMLDivElement);
  expect(computed(group, "display")).toBe("inline-flex");
  expect(computed(standalone, "border-radius")).toBe(
    resolve("border-radius", lightTheme.radii.borderRadius30),
  );
  expect(computed(standalone, "z-index")).toBe("auto");
});
