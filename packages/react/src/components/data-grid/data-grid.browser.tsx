import { createRef, useState } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { lightTheme } from "../../tokens/index.ts";
import { Box } from "../box/index.ts";
import { Button } from "../button/index.ts";
import { Input } from "../input/index.ts";
import {
  DataGrid,
  DataGridBody,
  DataGridCell,
  DataGridFoot,
  DataGridHead,
  DataGridHeader,
  DataGridHeaderSort,
  DataGridRow,
  type SortDirection,
} from "./index.ts";

test("one stop, row and column headers, spanning footer and focus restoration", async () => {
  const ref = createRef<HTMLTableElement>();
  const key = vi.fn();
  render(
    <>
      <Button>Before</Button>
      <DataGrid aria-label="Work" onKeyDown={key} ref={ref} scrollHorizontally striped>
        <DataGridHead>
          <DataGridRow>
            <DataGridHeader>Agent</DataGridHeader>
            <DataGridHeader id="tasks">Tasks</DataGridHeader>
          </DataGridRow>
        </DataGridHead>
        <DataGridBody>
          <DataGridRow selected={false}>
            <DataGridCell as="th" id="ada" scope="row">
              Ada
            </DataGridCell>
            <DataGridCell headers="ada tasks">23</DataGridCell>
          </DataGridRow>
          <DataGridRow selected>
            <DataGridCell as="th" scope="row">
              Lee
            </DataGridCell>
            <DataGridCell>
              <Button>Open</Button>
            </DataGridCell>
          </DataGridRow>
        </DataGridBody>
        <DataGridFoot>
          <DataGridRow>
            <DataGridCell colSpan={2}>Total</DataGridCell>
          </DataGridRow>
        </DataGridFoot>
      </DataGrid>
      <Button>After</Button>
    </>,
  );
  const grid = ref.current!;
  expect(grid).toHaveRole("grid");
  expect(grid).toHaveAccessibleName("Work");
  const [head, ada, lee, foot] = grid.rows;
  expect(head!.cells[1]!.scope).toBe("col");
  expect(ada!.cells[0]).toHaveRole("rowheader");
  expect(ada!.cells[1]!.headers).toBe("ada tasks");
  expect(ada).toHaveAttribute("aria-selected", "false");
  expect(lee).toHaveAttribute("aria-selected", "true");
  expect(computed(lee!, "background-color")).toBe(
    resolve("background-color", lightTheme.backgroundColors.colorBackgroundPrimaryWeakest),
  );
  await userEvent.keyboard("{Tab}{Tab}");
  expect(head!.cells[0]).toHaveFocus();
  expect(computed(head!.cells[0]!, "box-shadow")).not.toBe("none");
  await userEvent.keyboard("{End}{ArrowDown}");
  expect(ada!.cells[1]).toHaveFocus();
  await userEvent.keyboard("{Tab}");
  await expect.element(page.getByRole("button", { name: "After" })).toHaveFocus();
  await userEvent.keyboard("{Shift>}{Tab}{/Shift}");
  expect(ada!.cells[1]).toHaveFocus();
  await userEvent.keyboard("{PageDown}");
  expect(foot!.cells[0]).toHaveFocus();
  await userEvent.keyboard("{PageUp}{End}");
  expect(head!.cells[1]).toHaveFocus();
  await userEvent.keyboard("{Control>}{End}{/Control}");
  expect(foot!.cells[0]).toHaveFocus();
  await userEvent.keyboard("{Control>}{Home}{/Control}");
  expect(head!.cells[0]).toHaveFocus();
  expect(key).toHaveBeenCalled();
});

test("Enter edits, Tab crosses controls, Escape respects a nested handler", async () => {
  const root = render(
    <DataGrid aria-label="Edit" data-target>
      <DataGridBody>
        <DataGridRow>
          <DataGridCell>
            <Button disabled>Unavailable</Button>
            <Input aria-label="Name" defaultValue="Ana" />
            <Button>Save</Button>
          </DataGridCell>
          <DataGridCell>
            <input
              aria-label="Notes"
              onKeyDown={(event) => {
                if (event.key === "Escape" && event.currentTarget.value) {
                  event.preventDefault();
                  event.currentTarget.value = "";
                }
              }}
            />
          </DataGridCell>
        </DataGridRow>
      </DataGridBody>
    </DataGrid>,
  );

  const [first, second] = root.querySelectorAll("td");
  await userEvent.keyboard("{Tab}{Enter}");
  const input = page.getByRole("textbox", { name: "Name" });
  await expect.element(input).toHaveFocus();
  await userEvent.keyboard("{End}{ArrowLeft}n");
  await expect.element(input).toHaveValue("Anna");
  await userEvent.keyboard("{Tab}");
  await expect.element(page.getByRole("button", { name: "Save" })).toHaveFocus();
  await userEvent.keyboard("{Tab}a{Escape}");
  await expect.element(page.getByRole("textbox", { name: "Notes" })).toHaveFocus();
  await userEvent.keyboard("{Escape}");
  expect(second).toHaveFocus();
  await userEvent.keyboard("{ArrowLeft}");
  expect(first).toHaveFocus();
  await input.click();
  await userEvent.keyboard("{Escape}");
  expect(first).toHaveFocus();
});

function Sorted() {
  const [direction, setDirection] = useState<SortDirection>("none");

  return (
    <DataGrid aria-label="Sorted" data-target dir="rtl">
      <DataGridHead>
        <DataGridRow>
          <DataGridHeader>Name</DataGridHeader>
          <DataGridHeader aria-sort={direction}>
            Rank
            <DataGridHeaderSort
              direction={direction}
              i18nDescendingLabel="Descendente"
              onClick={() => setDirection(direction === "ascending" ? "descending" : "ascending")}
            />
          </DataGridHeader>
        </DataGridRow>
      </DataGridHead>
      <DataGridBody>
        {(direction === "ascending" ? ["A", "B"] : ["B", "A"]).map((name) => (
          <DataGridRow key={name}>
            <DataGridCell>{name}</DataGridCell>
            <DataGridCell>{name === "A" ? 1 : 2}</DataGridCell>
          </DataGridRow>
        ))}
      </DataGridBody>
    </DataGrid>
  );
}

test("RTL keys, keyboard sorting, localized announcements and pointer sorting", async () => {
  const root = render(<Sorted />);
  const header = root.querySelectorAll("th")[1]!;
  const sort = header.querySelector("button")!;
  expect(sort).toHaveAccessibleName("Unsorted");
  await userEvent.keyboard("{Tab}{ArrowLeft}");
  expect(header).toHaveFocus();
  await userEvent.keyboard("{Enter}");
  expect(sort).toHaveFocus();
  await userEvent.keyboard("{Enter}");
  expect(header).toHaveAttribute("aria-sort", "ascending");
  expect(sort).toHaveAccessibleName("Sort ascending");
  expect(sort.querySelector("[aria-live=polite]")).toHaveTextContent("Sort ascending");
  expect(root.querySelector("td")).toHaveTextContent("A");
  await userEvent.click(page.getByRole("button"));
  expect(header).toHaveAttribute("aria-sort", "descending");
  expect(sort).toHaveAccessibleName("Descendente");
  expect(root.querySelector("td")).toHaveTextContent("B");
  await userEvent.keyboard("{Escape}{ArrowRight}");
  expect(root.querySelector("th")).toHaveFocus();
});

test("sticky headers, overrides and hidden controls in a scrolling treegrid", async () => {
  const region = render(
    <Box maxHeight="size20" overflow="auto">
      <DataGrid aria-label="Teams" noWrap role="treegrid" tableLayout="fixed" variant="borderless">
        <DataGridHead stickyHeader top="0">
          <DataGridRow>
            <DataGridHeader textAlign="right">
              Team
              <DataGridHeaderSort direction="none" display="flex" hidden />
            </DataGridHeader>
          </DataGridRow>
        </DataGridHead>
        <DataGridBody>
          {Array.from({ length: 20 }, (_, index) => (
            <DataGridRow key={index}>
              <DataGridCell paddingBlock="space0" paddingInline="space0" style={{ height: 48 }}>
                {index}
              </DataGridCell>
            </DataGridRow>
          ))}
        </DataGridBody>
      </DataGrid>
    </Box>,
  );

  const table = region.querySelector("table")!;
  expect(table).toHaveRole("treegrid");
  expect(computed(table, "border-width")).toBe("0px");
  expect(computed(table, "table-layout")).toBe("fixed");
  expect(computed(table.querySelector("th")!, "text-align")).toBe("right");
  expect(computed(table.querySelector("td")!, "white-space")).toBe("nowrap");
  expect(computed(table.querySelector("td")!, "padding")).toBe("0px");
  expect(table.querySelector("button")).not.toBeVisible();
  region.scrollTop = 200;
  expect(region.scrollTop).toBe(200);
  expect(table.tHead!.getBoundingClientRect().top).toBeCloseTo(region.getBoundingClientRect().top);
  table.rows[6]!.cells[0]!.focus();
  await userEvent.keyboard("{ArrowUp}");
  expect(table.rows[5]!.cells[0]!).toHaveFocus();
  expect(table.rows[5]!.cells[0]!.getBoundingClientRect().top).toBeGreaterThanOrEqual(
    table.tHead!.getBoundingClientRect().bottom,
  );
});

function Pages() {
  const [name, setName] = useState("Ella");

  return (
    <>
      <DataGrid aria-label="People" element="PEOPLE">
        <DataGridHead>
          <DataGridRow>
            <DataGridHeader>Name</DataGridHeader>
          </DataGridRow>
        </DataGridHead>
        <DataGridBody>
          <DataGridRow key={name}>
            <DataGridCell>
              <Button>{name}</Button>
            </DataGridCell>
          </DataGridRow>
        </DataGridBody>
      </DataGrid>
      <Button onClick={() => setName("Jo")}>Next</Button>
    </>
  );
}

test("a plain header enters actionable mode and a replaced page restores the first stop", async () => {
  render(<Pages />);
  const header = page.getByRole("columnheader");

  await header.click();
  await expect.element(page.getByRole("grid")).toHaveAttribute("data-actionable", "true");
  await userEvent.keyboard("{Escape}{Enter}{ArrowDown}{Enter}");
  await expect.element(page.getByRole("button", { name: "Ella" })).toHaveFocus();
  await userEvent.keyboard("{Tab}{Enter}");
  await expect.element(page.getByRole("button", { name: "Jo" })).toHaveAttribute("tabindex", "-1");
  await userEvent.keyboard("{Shift>}{Tab}{/Shift}");
  await expect.element(header).toHaveFocus();
});

test("one visible entry survives responsive columns and a hidden panel without moving focus", async () => {
  await page.viewport(1100, 600);

  const root = render(
    <Box>
      <Button>Before</Button>
      <Box role="tabpanel">
        <DataGrid aria-label="Directory">
          <DataGridBody>
            <DataGridRow>
              <DataGridCell display={["none", "table-cell"]}>Name</DataGridCell>
              <DataGridCell>Phone</DataGridCell>
            </DataGridRow>
          </DataGridBody>
        </DataGrid>
      </Box>
    </Box>,
  );

  const panel = root.querySelector<HTMLElement>('[role="tabpanel"]')!;
  const [name, phone] = root.querySelectorAll("td");
  const before = root.querySelector("button")!;
  before.focus();
  expect(name).toHaveAttribute("tabindex", "0");
  await page.viewport(380, 600);
  await expect.poll(() => phone!.tabIndex).toBe(0);
  expect(name!.tabIndex).toBe(-1);
  panel.hidden = true;
  await expect.poll(() => phone!.tabIndex).toBe(-1);
  panel.hidden = false;
  await expect.poll(() => phone!.tabIndex).toBe(0);
  await page.viewport(1100, 600);
  phone!.style.display = "none";
  await expect.poll(() => name!.tabIndex).toBe(0);
  expect(before).toHaveFocus();
  await userEvent.keyboard("{Tab}");
  expect(name).toHaveFocus();
});

test("vertical keys use visual columns across row and column spans", async () => {
  const table = render(
    <DataGrid aria-label="Contacts" data-target>
      <DataGridBody>
        <DataGridRow>
          <DataGridCell colSpan={2} rowSpan={2}>
            Team
          </DataGridCell>
          <DataGridCell>Ada</DataGridCell>
          <DataGridCell>Yes</DataGridCell>
        </DataGridRow>
        <DataGridRow>
          <DataGridCell>Jules</DataGridCell>
          <DataGridCell>No</DataGridCell>
        </DataGridRow>
        <DataGridRow>
          <DataGridCell colSpan={2}>Other</DataGridCell>
          <DataGridCell>Lee</DataGridCell>
          <DataGridCell>Yes</DataGridCell>
        </DataGridRow>
      </DataGridBody>
    </DataGrid>,
  );

  const cells = table.querySelectorAll("td");
  cells[1]!.focus();
  await userEvent.keyboard("{ArrowDown}");
  expect(cells[3]).toHaveFocus();
  await userEvent.keyboard("{ArrowRight}{ArrowUp}");
  expect(cells[2]).toHaveFocus();
  await userEvent.keyboard("{Home}{ArrowDown}");
  expect(cells[5]).toHaveFocus();
  await userEvent.keyboard("{ArrowUp}");
  expect(cells[0]).toHaveFocus();
});

test.each([false, true])(
  "page keys use the vertical viewport with a nested scroller %s",
  async (nested) => {
    await page.viewport(820, nested ? 600 : 200);

    const root = render(
      <Box style={nested ? { height: 200, overflowY: "auto" } : undefined}>
        <DataGrid aria-label="Calls" dir="rtl" scrollHorizontally>
          <DataGridHead stickyHeader>
            <DataGridRow>
              <DataGridHeader style={{ height: 50 }}>Name</DataGridHeader>
            </DataGridRow>
          </DataGridHead>
          <DataGridBody>
            {Array.from({ length: 10 }, (_, index) => (
              <DataGridRow key={index}>
                <DataGridCell paddingBlock="space0" style={{ height: 50 }}>
                  {index}
                </DataGridCell>
              </DataGridRow>
            ))}
          </DataGridBody>
        </DataGrid>
      </Box>,
    );

    const cells = root.querySelectorAll("td");
    cells[0]!.focus();
    await userEvent.keyboard("{PageDown}");
    expect(cells[2]).toHaveFocus();
    await userEvent.keyboard("{PageUp}");
    expect(cells[0]).toHaveFocus();
  },
);

test("Tab skips inline editors until Enter and respects explicit opt-outs", async () => {
  render(
    <>
      <DataGrid aria-label="Notes">
        <DataGridBody>
          <DataGridRow>
            <DataGridCell>
              <div aria-label="Excluded" contentEditable role="textbox" tabIndex={-1} />
              <div aria-label="Note" contentEditable role="textbox" />
            </DataGridCell>
          </DataGridRow>
        </DataGridBody>
      </DataGrid>
      <Button>After</Button>
    </>,
  );

  const editor = page.getByRole("textbox", { name: "Note" });
  await userEvent.keyboard("{Tab}{Tab}");
  await expect.element(page.getByRole("button", { name: "After" })).toHaveFocus();
  await userEvent.keyboard("{Shift>}{Tab}{/Shift}{Enter}");
  await expect.element(editor).toHaveFocus();
  await expect.element(editor).not.toHaveAttribute("tabindex");
  await expect
    .element(page.getByRole("textbox", { name: "Excluded" }))
    .toHaveAttribute("tabindex", "-1");
  await userEvent.keyboard("a{Escape}");
  await expect.element(editor).toHaveTextContent("a");
  await expect.element(page.getByRole("gridcell")).toHaveFocus();
});

function suppressBlur(event: Event) {
  event.stopPropagation();
}

test.each(["editor", "row"])(
  "removing the focused %s without blur restores one stop",
  async (removed) => {
    const grid = render(
      <>
        <Button>Before</Button>
        <DataGrid aria-label="Contacts" data-target>
          <DataGridBody>
            <DataGridRow>
              <DataGridCell>
                <Input aria-label="Name" />
              </DataGridCell>
            </DataGridRow>
            <DataGridRow>
              <DataGridCell>Lee</DataGridCell>
            </DataGridRow>
          </DataGridBody>
        </DataGrid>
        <Button>After</Button>
      </>,
    );

    await userEvent.keyboard("{Tab}{Tab}{Enter}");
    await expect.element(page.getByRole("textbox")).toHaveFocus();

    // Firefox can remove the focused element without sending blur.
    document.addEventListener("focusout", suppressBlur, true);

    try {
      if (removed === "row") {
        grid.querySelector("tr")!.remove();
      } else {
        grid.querySelector("td")!.textContent = "Ada";
      }
    } finally {
      document.removeEventListener("focusout", suppressBlur, true);
    }

    await expect.poll(() => grid.querySelectorAll('[tabindex="0"]').length).toBe(1);
    expect(document.body).toHaveFocus();
    await userEvent.click(page.getByRole("button", { name: "Before" }));
    await userEvent.keyboard("{Tab}");
    expect(grid.querySelector("td")).toHaveFocus();
    await userEvent.keyboard("{Tab}");
    await expect.element(page.getByRole("button", { name: "After" })).toHaveFocus();
  },
);

test("Page keys at the grid boundaries do not scroll the surrounding page", async () => {
  const grid = render(
    <DataGrid aria-label="Names" data-target>
      <DataGridBody>
        <DataGridRow>
          <DataGridCell>Ada</DataGridCell>
        </DataGridRow>
        <DataGridRow>
          <DataGridCell>Jules</DataGridCell>
        </DataGridRow>
      </DataGridBody>
    </DataGrid>,
  );

  const prevented: Array<string> = [];

  function record(event: KeyboardEvent) {
    if (event.defaultPrevented) {
      prevented.push(event.key);
    }
  }

  document.addEventListener("keydown", record);

  try {
    grid.querySelector("td")!.focus();
    await userEvent.keyboard("{PageUp}{ArrowDown}{PageDown}");
  } finally {
    document.removeEventListener("keydown", record);
  }

  expect(prevented).toEqual(["PageUp", "ArrowDown", "PageDown"]);
});

test("vertical arrows keep hidden columns, skip their cells and omit display none", async () => {
  const grid = render(
    <DataGrid aria-label="Team" data-target>
      <DataGridBody>
        <DataGridRow>
          <DataGridCell>Ada</DataGridCell>
          <DataGridCell visibility="hidden">101</DataGridCell>
          <DataGridCell>Yes</DataGridCell>
        </DataGridRow>
        <DataGridRow>
          <DataGridCell>Jules</DataGridCell>
          <DataGridCell>102</DataGridCell>
          <DataGridCell>No</DataGridCell>
        </DataGridRow>
      </DataGridBody>
    </DataGrid>,
  );

  const cells = grid.querySelectorAll("td");
  cells[2]!.focus();
  await userEvent.keyboard("{ArrowDown}");
  expect(cells[5]).toHaveFocus();
  await userEvent.keyboard("{ArrowLeft}{ArrowUp}");
  expect(cells[4]).toHaveFocus();
  cells[1]!.style.display = "none";
  await userEvent.keyboard("{ArrowUp}");
  expect(cells[2]).toHaveFocus();
});
