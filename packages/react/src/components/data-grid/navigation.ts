import type { KeyboardEvent } from "react";

export function visibleRows(table: HTMLTableElement): Array<Array<HTMLTableCellElement>> {
  return Array.from(table.rows, (row) =>
    Array.from(row.cells).filter((cell) => cell.checkVisibility({ visibilityProperty: true })),
  ).filter((row) => row.length > 0);
}

function visualRows(table: HTMLTableElement) {
  const rows = Array.from(table.rows, (row) => ({ cells: new Array<HTMLTableCellElement>(), row }));

  for (const [index, { cells, row }] of rows.entries()) {
    let column = 0;

    for (const cell of row.cells) {
      if (!cell.checkVisibility()) {
        continue;
      }

      while (cells[column]) {
        column++;
      }

      const end = cell.rowSpan === 0 ? rows.length : index + cell.rowSpan;

      for (let i = index; i < end; i++) {
        const covered = rows[i];

        if (!covered || covered.row.parentElement !== row.parentElement) {
          break;
        }

        for (let j = column; j < column + cell.colSpan; j++) {
          covered.cells[j] = cell;
        }
      }

      column += cell.colSpan;
    }
  }

  return rows.filter(({ cells, row }) => row.checkVisibility() && cells.length > 0);
}

function pageHeight(table: HTMLTableElement) {
  let height = table.ownerDocument.documentElement.clientHeight;

  for (let parent = table.parentElement; parent; parent = parent.parentElement) {
    if (getComputedStyle(parent).overflowY !== "visible") {
      height = Math.min(height, parent.clientHeight);
    }
  }

  const head = table.tHead;

  return head && getComputedStyle(head).position === "sticky" ? height - head.offsetHeight : height;
}

function verticalDestination(
  table: HTMLTableElement,
  cell: HTMLTableCellElement,
  down: boolean,
  page: boolean,
) {
  const rows = visualRows(table);
  const start = rows.findIndex(({ cells }) => cells.includes(cell));
  const current = rows[start];

  if (!current) {
    return;
  }

  const column = current.cells.indexOf(cell);
  const step = down ? 1 : -1;
  let remaining = page ? pageHeight(table) - current.row.offsetHeight : 0;
  let target: HTMLTableCellElement | undefined;

  for (let i = start + step; ; i += step) {
    const candidate = rows[i];

    if (!candidate) {
      break;
    }

    const { cells, row } = candidate;
    remaining -= row.offsetHeight;

    if (target && remaining < 0) {
      break;
    }

    const next = cells[column] ?? cells.at(-1);

    if (next !== cell && next?.checkVisibility({ visibilityProperty: true })) {
      target = next;
    }
  }

  return target;
}

export function destination(
  event: KeyboardEvent<HTMLTableElement>,
  cell: HTMLTableCellElement,
): HTMLTableCellElement | undefined {
  const table = event.currentTarget;

  switch (event.key) {
    case "ArrowUp":
    case "ArrowDown":
    case "PageUp":
    case "PageDown":
      return verticalDestination(
        table,
        cell,
        event.key.endsWith("Down"),
        event.key.startsWith("Page"),
      );
  }

  const rows = visibleRows(table);
  const row = rows.find((items) => items.includes(cell));

  if (!row) {
    return;
  }

  const column = row.indexOf(cell);
  const edge = event.ctrlKey || event.metaKey;

  switch (event.key) {
    case "Home":
      return (edge ? rows[0] : row)?.[0];
    case "End":
      return (edge ? rows.at(-1) : row)?.at(-1);
    case "ArrowLeft":
    case "ArrowRight": {
      const forward = (event.key === "ArrowRight") !== table.matches(":dir(rtl)");

      return row[column + (forward ? 1 : -1)];
    }

    default:
      return;
  }
}
