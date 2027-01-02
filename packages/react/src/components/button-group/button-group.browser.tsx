import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { lightTheme } from "../../tokens/index.ts";
import { Button } from "../button/index.ts";
import { ToggleButton } from "../toggle-button/index.ts";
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
      <ToggleButton defaultSelected>Bold</ToggleButton>
      <ToggleButton>Italic</ToggleButton>
      <Button variant="secondary">Clear</Button>
      <ToggleButton defaultSelected disabled>
        Strike
      </ToggleButton>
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

test.each(["ltr", "rtl"])("attached links and buttons share the same edges in %s", async (dir) => {
  const group = render(
    <ButtonGroup aria-label="File" attached dir={dir}>
      <Button display="none">Hidden start</Button>
      <span hidden>File options</span>
      <Button variant="secondary">Save</Button>
      <span hidden>Details</span>
      <Button as="a" href="/details" variant="secondary">
        View
      </Button>
      <Button variant="secondary">Edit</Button>
      <Button as="a" href="/history" variant="secondary">
        History
      </Button>
      <span hidden>End</span>
      <Button as="a" display="none" href="/hidden">
        Hidden end
      </Button>
    </ButtonGroup>,
  );

  const [hiddenStart, first, link, button, last, hiddenEnd] = group.querySelectorAll("button, a");
  expect(computed(hiddenStart!, "display")).toBe("none");
  expect(computed(hiddenEnd!, "display")).toBe("none");
  expect(computed(first!, "border-start-end-radius")).toBe("0px");
  expect(computed(first!, "border-start-start-radius")).toBe("8px");
  expect(computed(link!, "border-radius")).toBe("0px");
  expect(computed(button!, "border-radius")).toBe("0px");
  expect(computed(last!, "border-end-start-radius")).toBe("0px");
  expect(computed(last!, "border-end-end-radius")).toBe("8px");
  await userEvent.hover(link!);
  expect(layer(link!)).toBeGreaterThan(layer(button!));
  await userEvent.tab();
  await userEvent.tab();
  await userEvent.hover(button!);
  expect(document.activeElement).toBe(link);
  expect(layer(link!)).toBeGreaterThan(layer(button!));
});

test("attached action styles allow consumer radius and layer overrides", () => {
  const group = render(
    <ButtonGroup aria-label="File" attached>
      <Button borderEndEndRadius="borderRadius20">Save</Button>
      <Button as="a" borderStartStartRadius="borderRadius40" href="/details" zIndex="zIndex70">
        Details
      </Button>
    </ButtonGroup>,
  );

  expect(computed(group.children[0]!, "border-end-end-radius")).toBe("4px");
  expect(computed(group.children[1]!, "border-start-start-radius")).toBe("12px");
  expect(layer(group.children[1]!)).toBe(70);
});

test("attached toggles and actions round only the visible ends", async () => {
  const group = render(
    <ButtonGroup aria-label="Formatting" attached>
      <ToggleButton display={{ base: "none", md: "inline-block" }}>Bold</ToggleButton>
      <ToggleButton defaultSelected>Italic</ToggleButton>
      <Button variant="secondary">Clear</Button>
      <ToggleButton display={["none", null, "inline-block"]}>Strike</ToggleButton>
    </ButtonGroup>,
  );

  const [bold, italic, clear, strike] = group.querySelectorAll("button");

  for (const width of [1024, 399]) {
    await page.viewport(width, 600);
    const wide = width >= 1024;
    expect(computed(bold!, "display")).toBe(wide ? "block" : "none");
    expect(computed(strike!, "display")).toBe(wide ? "block" : "none");
    expect(computed(italic!, "border-start-start-radius")).toBe(wide ? "0px" : "8px");
    expect(computed(italic!, "border-start-end-radius")).toBe("0px");
    expect(computed(clear!, "border-end-start-radius")).toBe("0px");
    expect(computed(clear!, "border-end-end-radius")).toBe(wide ? "0px" : "8px");
  }
});

test.each(["ltr", "rtl"])("attached edges follow responsive actions in %s", async (dir) => {
  const group = render(
    <ButtonGroup aria-label="File" attached dir={dir}>
      <Button as="a" display={{ base: "none", md: "inline-block" }} href="/files">
        Files
      </Button>
      <Button>Save</Button>
      <span hidden>More</span>
      <Button as="a" href="/history">
        History
      </Button>
      <Button display={["inline-block", null, "none", "inline-block"]}>Delete</Button>
    </ButtonGroup>,
  );

  const [files, save, history, remove] = group.querySelectorAll("button, a");

  for (const width of [399, 400, 1023, 1024, 1232, 800]) {
    await page.viewport(width, 600);
    const showFiles = width >= 1024;
    const showDelete = width < 1024 || width >= 1232;
    expect(computed(files!, "display")).toBe(showFiles ? "block" : "none");
    expect(computed(remove!, "display")).toBe(showDelete ? "block" : "none");
    expect(computed(save!, "border-start-start-radius")).toBe(showFiles ? "0px" : "8px");
    expect(computed(history!, "border-end-end-radius")).toBe(showDelete ? "0px" : "8px");
  }
});

test.each(["ltr", "rtl"])("range displays keep the visible outside corners in %s", async (dir) => {
  const container = render(
    <div dir={dir}>
      <ButtonGroup aria-label="Ranges" attached>
        <Button display={{ smDown: "none" }}>Add</Button>
        <Button>Save</Button>
        <Button as="a" display={{ base: "none", smOnly: "inline-block" }} href="/history">
          History
        </Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Down" attached>
        <Button display={{ mdDown: "none" }}>Add</Button>
        <Button>Save</Button>
        <Button display={{ lgDown: "none" }}>History</Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Only" attached>
        <Button display={{ mdOnly: "none" }}>Add</Button>
        <Button>Save</Button>
        <Button display={{ lgOnly: "none" }}>History</Button>
      </ButtonGroup>
      <ButtonGroup aria-label="To" attached>
        <Button display={{ smToMd: "none" }}>Add</Button>
        <Button>Save</Button>
        <Button display={{ mdToLg: "none" }}>History</Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Equivalent ranges" attached>
        <Button display={{ smOnly: "none", smToMd: "inline-block" }}>Add</Button>
        <Button>Save</Button>
        <Button
          display={{ lg: "none", lgOnly: "inline-block", mdOnly: "inline-block", mdToLg: "none" }}
        >
          History
        </Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Overlapping ranges" attached>
        <Button display={{ md: "inline-block", smToLg: "none" }}>Add</Button>
        <Button>Save</Button>
        <Button
          display={{ lgDown: "none", mdDown: "inline-block", smDown: "none", smToLg: "none" }}
        >
          History
        </Button>
      </ButtonGroup>
    </div>,
  );

  for (const width of [399, 400, 1023, 1024, 1231, 1232, 800]) {
    await page.viewport(width, 600);

    for (const group of container.children) {
      const [first, middle, last] = group.children;
      expect(computed(middle!, "border-start-start-radius")).toBe(
        computed(first!, "display") === "none" ? "8px" : "0px",
      );
      expect(computed(middle!, "border-end-end-radius")).toBe(
        computed(last!, "display") === "none" ? "8px" : "0px",
      );
    }
  }
});
