import type { KeyboardEvent } from "react";

export function visibleRows(table: HTMLTableElement): Array<Array<HTMLTableCellElement>> {
  return Array.from(table.rows, (row) =>
    Array.from(row.cells).filter((cell) => cell.checkVisibility()),
  ).filter((row) => row.length > 0);
}

export function destination(
  event: KeyboardEvent<HTMLTableElement>,
  cell: HTMLTableCellElement,
): HTMLTableCellElement | undefined {
  const table = event.currentTarget;
  const rows = visibleRows(table);
  const index = rows.findIndex((row) => row.includes(cell));
  const row = rows[index];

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

    case "ArrowUp":
    case "ArrowDown":
    case "PageUp":
    case "PageDown": {
      const down = event.key.endsWith("Down");
      const page = event.key.startsWith("Page");

      const height =
        table.parentElement?.closest('[role="region"]')?.clientHeight ?? window.innerHeight;

      const step = page ? Math.max(1, Math.floor(height / cell.offsetHeight) - 1) : 1;
      const target = rows[Math.min(rows.length - 1, Math.max(0, index + (down ? step : -step)))];
      let offset = row.slice(0, column).reduce((sum, item) => sum + item.colSpan, 0);

      return (
        target?.find((item) => {
          offset -= item.colSpan;

          return offset < 0;
        }) ?? target?.at(-1)
      );
    }

    default:
      return;
  }
}
