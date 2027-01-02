"use client";

import { type JSX, type RefObject, useMemo, useRef, useState } from "react";
import { FocusScope, useFocusManager } from "react-aria/FocusScope";
import { mergeRefs } from "react-aria/mergeRefs";
import { Box } from "../box/index.ts";
import { Table, type TableProps } from "../table/index.ts";
import { destination, visibleRows } from "./navigation.ts";

export type DataGridProps = Omit<TableProps, "role" | "isActionable" | "tabIndex"> & {
  "aria-label": string;
  element?: string;
  role?: "grid" | "treegrid";
};

function observeTabStops(
  root: HTMLTableElement,
  active: RefObject<HTMLTableCellElement | null>,
  saved: Map<Element, string | null>,
  setActionable: (value: boolean) => void,
) {
  function restore(all: boolean) {
    for (const [node, index] of saved) {
      if (!all && root.contains(node)) {
        continue;
      }

      saved.delete(node);

      if (index === null) {
        node.removeAttribute("tabindex");
      } else {
        node.setAttribute("tabindex", index);
      }
    }
  }

  const sync = () => {
    if (root.dataset.actionable === "true") {
      if (!root.contains(root.ownerDocument.activeElement)) {
        setActionable(false);

        return;
      }

      if (active.current?.tabIndex === 0) {
        active.current.tabIndex = -1;
      }

      restore(true);

      return;
    }

    restore(false);

    if (
      !active.current?.checkVisibility({ visibilityProperty: true }) ||
      !root.contains(active.current)
    ) {
      if (active.current) {
        active.current.tabIndex = -1;
      }

      active.current = visibleRows(root)[0]?.[0] ?? null;
    }

    if (active.current && active.current.tabIndex !== 0) {
      active.current.tabIndex = 0;
    }

    for (const node of root.querySelectorAll<HTMLElement>(
      "a[href],button,input,select,textarea,summary,[contenteditable],[tabindex],audio[controls],video[controls],iframe",
    )) {
      const implicitEditor =
        node.isContentEditable &&
        !node.parentElement?.isContentEditable &&
        !node.hasAttribute("tabindex");

      if (node.matches("td,th") || (node.tabIndex < 0 && !implicitEditor)) {
        continue;
      }

      saved.set(node, node.getAttribute("tabindex"));
      node.tabIndex = -1;
    }
  };

  sync();
  const observer = new MutationObserver(sync);

  const visibility = ["hidden", "style", "class"];

  for (let parent = root.parentElement; parent; parent = parent.parentElement) {
    observer.observe(parent, { attributeFilter: visibility, attributes: true });
  }

  const size = new ResizeObserver(sync);
  size.observe(root);
  const view = root.ownerDocument.defaultView;
  view?.addEventListener("resize", sync);

  observer.observe(root, {
    attributeFilter: [
      ...visibility,
      "data-actionable",
      "contenteditable",
      "disabled",
      "href",
      "tabindex",
    ],
    attributes: true,
    childList: true,
    subtree: true,
  });

  return () => {
    view?.removeEventListener("resize", sync);
    size.disconnect();
    observer.disconnect();
    restore(true);
  };
}

function GridTable({
  element = "DATA_GRID",
  onBlurCapture,
  onClickCapture,
  onFocusCapture,
  onKeyDown,
  ref,
  role = "grid",
  scrollHorizontally,
  ...props
}: DataGridProps): JSX.Element {
  const manager = useFocusManager();
  const active = useRef<HTMLTableCellElement | null>(null);
  const controls = useRef(new Map<Element, string | null>());
  const [actionable, setActionable] = useState(false);

  const table = useMemo(
    () =>
      mergeRefs(ref, (root: HTMLTableElement | null) =>
        root ? observeTabStops(root, active, controls.current, setActionable) : undefined,
      ),
    [ref],
  );

  const grid = (
    <Table
      {...props}
      data-actionable={actionable}
      data-paste-element={element}
      isActionable={actionable}
      onBlurCapture={(event) => {
        onBlurCapture?.(event);

        if (!event.currentTarget.contains(event.relatedTarget)) {
          setActionable(false);
        }
      }}
      onClickCapture={(event) => {
        onClickCapture?.(event);

        if (active.current?.contains(event.currentTarget.ownerDocument.activeElement)) {
          setActionable(true);
        }
      }}
      onFocusCapture={(event) => {
        onFocusCapture?.(event);
        const cell = event.target.closest<HTMLTableCellElement>("td,th");

        if (!cell || cell.closest("table") !== event.currentTarget) {
          return;
        }

        if (active.current) {
          active.current.tabIndex = -1;
        }

        active.current = cell;
        const head = event.currentTarget.tHead;

        if (
          head &&
          !head.contains(cell) &&
          cell.getBoundingClientRect().top < head.getBoundingClientRect().bottom
        ) {
          cell.scrollIntoView({ block: "center", inline: "nearest" });
        }

        const inside = !cell.isSameNode(event.target);
        cell.tabIndex = inside ? -1 : 0;
        setActionable(inside);
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        const cell = active.current;

        if (
          event.defaultPrevented ||
          !cell ||
          !cell.contains(cell.ownerDocument.activeElement) ||
          event.altKey
        ) {
          return;
        }

        if (event.key === "Escape" && actionable) {
          event.preventDefault();
          cell.focus();
          setActionable(false);

          return;
        }

        if (event.target !== cell) {
          return;
        }

        if (event.key === "Enter") {
          event.preventDefault();
          manager?.focusNext({
            accept: (node) => cell.contains(node) && (actionable || controls.current.has(node)),
            from: cell,
            tabbable: actionable,
          });
          setActionable(true);

          return;
        }

        const next = destination(event, cell);

        if (
          next ||
          event.key.startsWith("Arrow") ||
          event.key === "PageUp" ||
          event.key === "PageDown"
        ) {
          event.preventDefault();
        }

        next?.focus();
      }}
      ref={table}
      role={role}
    />
  );

  return scrollHorizontally ? (
    <Box aria-label={props["aria-label"]} overflowX="auto" role="region" tabIndex={-1}>
      {grid}
    </Box>
  ) : (
    grid
  );
}

export function DataGrid(props: DataGridProps): JSX.Element {
  return (
    <FocusScope>
      <GridTable {...props} />
    </FocusScope>
  );
}
